#pragma once
#include <stdint.h>
#include <math.h>
// Firmware maps this to WLED's sin_approx(): libm sinf() pulls ~1KB of
// range-reduction tables into DRAM on ESP8266. Host tests keep sinf().
#ifndef WLED_FX_SIN
#define WLED_FX_SIN sinf
#endif

namespace HolidayEffects {
inline uint32_t rgb(unsigned r,unsigned g,unsigned b){return (r<<16)|(g<<8)|b;}
inline uint32_t hsv(unsigned h,unsigned v){
 h%=1536; unsigned a=h&255, q=(v*(255-a))/255, z=(v*a)/255;
 switch(h>>8){case 0:return rgb(v,z,0);case 1:return rgb(q,v,0);case 2:return rgb(0,v,z);case 3:return rgb(0,q,v);case 4:return rgb(z,0,v);default:return rgb(v,0,q);}
}
template<class SetPixel> void render(int w,int h,uint32_t now,uint8_t speed,int mode,SetPixel set){
 if(w<=0||h<=0)return;
 const float t=(float)((uint64_t(now)*(uint32_t(speed)+32u)/160u)%180000u)/1000.0f;
 const float invW=1.0f/w, invH=1.0f/h;
 if(mode==0){
  int count=(w*h+9)/18; if(count<3)count=3; if(count>64)count=64;
  int16_t flakeX[64], flakeY[64];
  const int tx=int(t*.4f);
  const float tyBase=t*(h*0.1f);
  for(int k=0;k<count;k++){
   flakeX[k]=int16_t((k*7+tx)%w);
   flakeY[k]=int16_t((k*11+int(tyBase*(1.1f+(k%3)*.25f)))%h);
  }
  // Three tiered fir trees in pixel space (crisp at low resolution); the middle one is the tallest.
  const float cxF[3]={.17f,.50f,.83f}, topF[3]={.30f,.08f,.34f};
  const int base=h-3;                       // lowest branch row; trunk at h-2, snowy ground at h-1
  float tcx[3], tslope[3]; int ttop[3], ttiers[3];
  for(int i=0;i<3;i++){
   tcx[i]=cxF[i]*w-.5f;
   ttop[i]=int(topF[i]*h); if(ttop[i]>base-2)ttop[i]=base-2; if(ttop[i]<0)ttop[i]=0;
   const int H=base-ttop[i]+1;
   ttiers[i]=H<6?2:3;
   float maxHalf=w*.13f; if(maxHalf>H*.6f)maxHalf=H*.6f; if(maxHalf<1.f)maxHalf=1.f;
   tslope[i]=maxHalf/H;
  }
  for(int x=0;x<w;x++){
   int16_t colY[64]; int colN=0;
   for(int k=0;k<count;k++) if(flakeX[k]==x) colY[colN++]=flakeY[k];
   const float u=(x+.5f)*invW;
   const float wave=.19f+.07f*WLED_FX_SIN(u*6.0f+t*.6f);
   for(int y=0;y<h;y++){
    const float v=(y+.5f)*invH;
    float glow=1.0f-fabsf(v-wave)*5.0f; if(glow<0)glow=0;
    // darker night sky with a soft aurora band, so the trees stand out
    uint32_t color=rgb(3+unsigned(6*glow),6+unsigned(30*glow),16+unsigned(30*glow));
    for(int i=0;i<3;i++){
     const float dx=fabsf(x-tcx[i]);
     if(y==h-2 && h>=6 && dx<=.6f){ color=rgb(110,62,28); continue; }   // trunk
     if(y<ttop[i]||y>base)continue;
     const int dy=y-ttop[i], H=base-ttop[i]+1;
     const float tf=float(dy)*ttiers[i]/H; const float local=tf-int(tf);
     float half=tslope[i]*(dy+1)*(.55f+.45f*local); if(half<.5f)half=.5f;  // stepped, widening tiers
     if(dx>half)continue;
     const bool rim=dx>half-1.f;
     if(dy==0) color=rgb(210,230,255);                                     // snowy tip
     else if(rim && local>.55f) color=rgb(200,222,250);                    // snow on branch ends
     else color=rim?rgb(45,170,70):rgb(16,118+((x+y)%2)*14,40);           // bright pine green, lighter edges
    }
    if(y==h-1)color=((x*7+3)%5==0)?rgb(215,232,255):rgb(150,182,218);    // snowy ground
    for(int j=0;j<colN;j++) if(colY[j]==y){color=rgb(188,217,248);break;}
    set(x,y,color);
   }
  }
 }else if(mode==1){
  const float growth=(WLED_FX_SIN(t*3.14159265f/6.0f-1.57079633f)+1.0f)*.5f;
  const float minDim=float(w<h?w:h);
  const float scale=minDim*.55f;
  const float gLim=growth*.45f;
  for(int y=0;y<h;y++){
   const float v=(y+.5f)*invH;
   const float ev=v<1.0f-v?v:1.0f-v;
   for(int x=0;x<w;x++){
    const float u=(x+.5f)*invW;
    const float eu=u<1.0f-u?u:1.0f-u;
    const float edge=eu<ev?eu:ev;
    int pattern=(x*7+y*11+(x*y)%5)%9;
    float z=0;
    if(pattern<5||x==0||x==w-1||y==0||y==h-1){z=(gLim-edge)*scale; if(z<0)z=0; if(z>1)z=1;}
    set(x,y,rgb(5+unsigned(130*z),15+unsigned(190*z),30+unsigned(210*z)));
   }
  }
 }else{
  const float glintShift=.32f-.12f*WLED_FX_SIN(t);
  const float hueBase=.95f+t*.08f;
  for(int y=0;y<h;y++){
   const float v=(y+.5f)*invH;
   const float dy=(v-.55f)/.34f;
   const float dy2=dy*dy;
   const float b=dy+.36f;
   const float b2=b*b;
   for(int x=0;x<w;x++){
    const float u=(x+.5f)*invW;
    uint32_t color=rgb(4,8,18);
    const float dx=(u-.5f)/.40f;
    const float r=dx*dx+dy2;
    if(r<1.0f){
     float brightness=1.0f-r*.5f; if(brightness<.18f)brightness=.18f;
     int hue=int((hueBase+dx*.13f)*1536.0f);
     color=hsv((unsigned)(hue+15360),unsigned(brightness*220.0f));
     const float a=dx+glintShift;
     if(a*a+b2<.15f)color=rgb(250,225,222);
    }
    if(fabsf(u-.5f)<invW&&v>.11f&&v<.22f)color=rgb(155,115,35);
    set(x,y,color);
   }
  }
 }
}
}
