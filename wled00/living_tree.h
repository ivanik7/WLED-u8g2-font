// Adaptive Christmas scene. Pure renderer shared by firmware and host tests.
#pragma once
#include <stdint.h>
#include <stddef.h>
#include <math.h>
// Firmware maps this to WLED's sin_approx(): libm sinf() pulls ~1KB of
// range-reduction tables into DRAM on ESP8266. Host tests keep sinf().
#ifndef WLED_FX_SIN
#define WLED_FX_SIN sinf
#endif
#include "holiday_snow.h"
namespace LivingTree {
inline uint32_t rgb(unsigned r,unsigned g,unsigned b) { return ((r&255u)<<16)|((g&255u)<<8)|(b&255u); }
inline uint32_t dim(uint32_t c,float v) {
 if(v<0.f)v=0.f; if(v>1.f)v=1.f;
 return rgb(unsigned(((c>>16)&255)*v),unsigned(((c>>8)&255)*v),unsigned((c&255)*v));
}
inline uint32_t blendRgb(uint32_t a,uint32_t b,float t) {
 if(t<=0.f)return a; if(t>=1.f)return b;
 const float u=1.f-t;
 return rgb(
  unsigned(((a>>16)&255)*u+((b>>16)&255)*t),
  unsigned(((a>>8)&255)*u+((b>>8)&255)*t),
  unsigned((a&255)*u+(b&255)*t));
}
inline uint32_t hash(uint32_t v) { v^=v>>16;v*=0x7feb352dUL;v^=v>>15;v*=0x846ca68bUL;return v^(v>>16); }
// Shared stepped-bough silhouette radius for row y; returns <0 outside vertical tree bounds.
inline float boughRadius(int w,int h,int y,float grow,float& outLocal) {
 const int top=h/8>1?h/8:1, base=h-3;
 if(y<top || y>base) return -1.f;
 const float depth=base-top>0?float(base-top):1.f;
 const float half=fminf((w-2)*.5f,depth*.68f);
 const int tiers=depth<8.f?2:(depth<14.f?3:(depth<21.f?4:5));
 const float q=(y-top)/depth;
 if(q<1.f-grow) return -1.f;
 const float tf=q*tiers;
 const int tier=(int(tf)<tiers)?int(tf):tiers-1;
 const float local=tf-tier;
 outLocal=local;
 const float tierMax=half*(.48f+.52f*(float(tier+1)/tiers));
 float radius;
 if(tier==0) {
  radius=.5f+(tierMax-.5f)*powf(local,.72f);
 } else {
  const float tierMin=fmaxf(.5f,tierMax*.55f);
  radius=tierMin+(tierMax-tierMin)*local;
 }
 if(y==base) radius=half;
 if(radius<.5f) radius=.5f;
 return radius;
}
inline bool inFoliage(int w,int h,int x,int y,float grow) {
 if(w<4||h<4||x<0||x>=w) return false;
 float local=0.f;
 const float radius=boughRadius(w,h,y,grow,local);
 if(radius<0.f) return false;
 return fabsf(x-(w-1)*.5f)<=radius+.01f;
}
// Highest foliage pixel in column x (where a falling flake first hits the tree), or -1.
inline int topFoliageY(int w,int h,int x,float grow) {
 if(w<4||h<4||x<0||x>=w) return -1;
 const int top=h/8>1?h/8:1, base=h-3;
 for(int y=top;y<=base;y++) if(inFoliage(w,h,x,y,grow)) return y;
 return -1;
}
inline bool isOrnamentOrGarland(int w,int h,int x,int y,float radius,uint8_t lights,bool ornaments) {
 const int top=h/8>1?h/8:1;
 if(y<=top || radius<1.4f || lights<=8) return false;
 const float dx=fabsf(x-(w-1)*.5f);
 const float innerLim=radius-.95f;
 if(dx>innerLim) return false;
 if(((x+y*2+100)%5)==0) return true;
 return ornaments && (hash(uint32_t(x)*31u+uint32_t(y)*97u)%11==0);
}
inline uint32_t skyStar(int w,int h,int x,int y,float t) {
 if(w<6 || h<6 || y>=h-2) return 0;
 const uint32_t hv=hash(uint32_t(x)*131u+uint32_t(y)*977u+19u);
 if((hv%23u)!=0) return 0;
 const float tw=.5f+.5f*WLED_FX_SIN(t*(1.4f+(hv&7u)*.25f)+float(hv&255u)*.025f);
 if(tw<.55f) return 0;
 const float k=(tw-.55f)/.45f;
 return (hv&8u)?dim(rgb(220,235,255),k*.42f):dim(rgb(255,232,175),k*.38f);
}
inline uint32_t treePixel(int w,int h,int x,int y,uint32_t ms,uint8_t style,uint8_t lights,bool ornaments) {
 if(w<1||h<1||x<0||y<0||x>=w||y>=h)return 0;
 if(w<4||h<4)return x==w/2?rgb(8,140,28):0;
 const float t=(ms%120000)/1000.f, cx=(w-1)*.5f;
 const int top=h/8>1?h/8:1, base=h-3;
 const float grow=1.f; // Tree always stays visible; style==2 cycles snow accumulation & thaw instead.
 // Centered golden star at the crown (symmetric 2px on even widths, 1px/5px on odd/large).
 const int starY=top-1;
 const bool isStarCore=(w%2==0)?(fabsf(x-cx)<=.6f && y==starY):(x==w/2 && y==starY);
 const bool isStarHalo=(h>=24) && (fabsf(x-cx)<=1.6f && abs(y-starY)<=1 && (fabsf(x-cx)<=.6f || y==starY));
 if(grow>.80f && (isStarCore || isStarHalo)) {
  const float st=WLED_FX_SIN(t*2.2f);
  const float pulse=.78f+.22f*st*st;
  return dim(rgb(255,215,55), isStarCore ? pulse : pulse*.45f);
 }
 // Snowy ground drift
 if (y == h-1 || (h >= 8 && y == h-2 && HolidaySnow::bank(x, w) > .53f)) {
  const float shimmer=.88f+.12f*WLED_FX_SIN(t*1.4f+x*.9f);
  return dim(rgb(115,155,195), shimmer);
 }
 // Warm wooden trunk
 if(y>base && y<h-1 && fabsf(x-cx)<=fmaxf(.55f,w*.08f)) return rgb(135,68,24);
 float local=0.f;
 const float radius=boughRadius(w,h,y,grow,local);
 if(radius<0.f) return 0;
 const float dx=fabsf(x-cx);
 if(dx>radius+.01f) return 0;
 // Lush layered pine green: brighter emerald tips on outer edges & tier bottoms
 const float edge=dx/(radius+.01f);
 const float bough=0.55f+0.30f*local+0.15f*edge;
 const float sway=WLED_FX_SIN(y*.75f+t*.6f)*.08f;
 unsigned g=unsigned(110.f+85.f*(bough+sway)); if(g>220)g=220;
 unsigned r=unsigned(6.f+10.f*edge);
 unsigned b=unsigned(18.f+18.f*(1.f-edge));
 uint32_t c=rgb(r,g,b);
 // Festive garland & ornaments (keep top peak & silhouette crisp green)
 static const uint32_t warmColors[]={0xff4538,0xffc83d,0x55b8ff,0xff70d9};
 const float lscale=lights/255.f;
 if(y>top && radius>=1.4f && lights>8) {
  // Keep outer edge pixels lush green so the stepped silhouette stays razor-sharp
  const float innerLim=radius-.95f;
  // Diagonal draped garland swag
  const int diag=(x+y*2+100)%5;
  if(diag==0 && dx<=innerLim) {
   const float phase=style==1?(t*3.2f-y*.65f-x*.35f):(style==2?(t*2.4f+y*1.2f-x*.85f):(t*1.7f+y*1.9f+x*.7f));
   const float v=style==0?(.60f+.40f*(.5f+.5f*WLED_FX_SIN(phase))):(.45f+.55f*(.5f+.5f*WLED_FX_SIN(phase)));
   const uint32_t gc=warmColors[(y+x+(style==2?int(t*.5f):0))%4];
   c=dim(gc, v*lscale);
  } else if(ornaments && dx<=innerLim && hash(uint32_t(x)*31u+uint32_t(y)*97u)%11==0) {
   const float v=.52f+.48f*(.5f+.5f*WLED_FX_SIN(t*1.8f+x*1.3f+y*2.1f));
   c=dim(warmColors[(x*3+y)%4], v*lscale);
  }
 }
 return c;
}
// Flake position: each fall starts in a new pseudo-random column, so snow covers the whole width.
inline uint32_t flake(int w,int h,uint32_t seed,float travel,float gust,int& x,int& y) {
 const float ph=(seed&65535)/65536.f+travel;
 const uint32_t cyc=uint32_t(ph);
 y=int((ph-float(cyc))*h); if(y>=h)y=h-1;
 x=HolidaySnow::column(w, hash(seed^(cyc*2654435761u)), gust);
 return cyc;
}
template<class Emit> void render(int w,int h,uint32_t now,uint8_t speed,uint8_t snow,uint8_t style,uint8_t lights,bool snowOn,bool ornaments,Emit emit) {
 if(w<1||h<1)return;
 // Widen before multiplying to prevent arithmetic overflow.
 const uint32_t ms=uint32_t((uint64_t(now)*(64+speed))/192);
 const float time=(ms%120000)/1000.f;
 const float grow=1.f;
 const float snowCycle = style==2 ? (.5f + .5f * WLED_FX_SIN(time * 0.26179939f)) : 1.f;
 const float capAmt=(snowOn && snow)?((.35f+.35f*(snow/255.f)) * snowCycle):0.f;
 const uint32_t glint=ms/350;
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){
  uint32_t c=treePixel(w,h,x,y,ms,style,lights,ornaments);
  if(c==0) {
   c=skyStar(w,h,x,y,time);
  } else if(capAmt>0.f && inFoliage(w,h,x,y,grow) && !inFoliage(w,h,x,y-1,grow)) {
   float local=0.f;
   const float rad=boughRadius(w,h,y,grow,local);
   if(!isOrnamentOrGarland(w,h,x,y,rad,lights,ornaments)) {
    const uint32_t sc=(hash(uint32_t(x)*17u+uint32_t(y)*31u+glint)%19u==0)?rgb(255,255,255):rgb(205,228,255);
    c=blendRgb(c, sc, capAmt);
   }
  }
  emit(x,y,c);
 }
 if(!snowOn||!snow)return;
 int count=4+int(uint32_t(w)*uint32_t(h)*snow/11000);
 if(count>64)count=64;
 const float gust = HolidaySnow::wind(w, time);
 // 1.5x the approved initial snow speed; normalized to matrix height.
 for(int i=0;i<count;i++) {
  const uint32_t seed=hash(i+741);
  const float rate=1.5f*(.055f+((seed>>8)&255)*(.045f/255));
  int x,y; flake(w,h,seed,time*rate,gust,x,y);
  const int hitY=topFoliageY(w,h,x,grow);
  // Settling flakes stop at the upper bough instead of passing through the tree.
  if(hitY>=0 && (seed&7u)<4u && y>=hitY) continue;
  if(treePixel(w,h,x,y,ms,style,lights,ornaments)==0)emit(x,y,rgb(155,190,235));
 }
}

// ---- Snow drift & branch accumulation: flakes pile on both the ground and upper boughs ----
// State layout (caller-owned, zero-initialised is fine, 4-byte aligned):
//   [uint32 lastMs][uint16 w][uint16 h][float pile[w]][float canopy[w]][uint8 landed fall per flake, 64]
inline size_t driftStateSize(int w) { return 8 + size_t(w > 0 ? w : 0) * 2 * sizeof(float) + 64; }
inline float driftMax(int h) { return h < 6 ? 1.f : h / 5.f; } // a drift never exceeds ~1/5 of the matrix (keeps the tree visible)
template<class Emit> void renderDrift(int w,int h,uint32_t now,uint8_t speed,uint8_t snow,uint8_t style,uint8_t lights,bool snowOn,bool ornaments,uint8_t* st,Emit emit) {
 if(w<1||h<1||!st)return;
 const uint32_t ms=uint32_t((uint64_t(now)*(64+speed))/192);
 uint32_t& lastMs=*reinterpret_cast<uint32_t*>(st);
 uint16_t* dim2=reinterpret_cast<uint16_t*>(st+4);
 float* pile=reinterpret_cast<float*>(st+8);
 float* canopy=pile+w;
 uint8_t* prevY=st+8+size_t(w)*2*sizeof(float);
 if(dim2[0]!=w||dim2[1]!=h) { // new segment size: start from a clean ground & bare branches
  dim2[0]=w; dim2[1]=h; lastMs=ms;
  for(int x=0;x<w;x++){ pile[x]=0.f; canopy[x]=0.f; }
  for(int i=0;i<64;i++)prevY[i]=255; // 255 = never landed (fall index is 0..127)
 }
 uint32_t dtMs=ms-lastMs; lastMs=ms;
 if(dtMs>1000)dtMs=1000; // effect was paused or clock jumped: do not melt everything at once
 const float dt=dtMs/1000.f, maxPile=driftMax(h);
 const float time=(ms%120000)/1000.f;
 // Style 2 cycles snow refresh (24s active snowfall, 12s gentle thaw) without ever hiding the tree.
 const bool thawing = (style == 2) && (fmodf(time, 36.f) >= 24.f);
 // Melt: ground thaws slowly (~4 min), branch snow gently (~2 min); style 2 thaws briskly during refresh window.
 const float pileMelt = thawing ? (.24f + .35f) : .01f;
 const float canopyMelt = thawing ? .14f : .0025f;
 for(int x=0;x<w;x++){
  pile[x]-=dt*(pileMelt + pile[x]/(thawing ? 10.f : 240.f)); if(pile[x]<0.f)pile[x]=0.f;
  canopy[x]-=dt*(canopyMelt + canopy[x]/(thawing ? 8.f : 120.f)); if(canopy[x]<0.f)canopy[x]=0.f;
 }
 // Falling flakes: ~50% hitting a tree column settle onto the upper bough instead of passing through.
 int count=0;
 if(snowOn&&snow&&!thawing){ count=4+int(uint32_t(w)*uint32_t(h)*snow/11000); if(count>64)count=64; }
 const float grow=1.f;
 const float gust = HolidaySnow::wind(w, time);
 int16_t fx[64], fy[64];
 for(int i=0;i<count;i++) {
  const uint32_t seed=hash(i+741);
  const float rate=1.5f*(.055f+((seed>>8)&255)*(.045f/255));
  int x,y; const uint8_t cyc=uint8_t(flake(w,h,seed,time*rate,gust,x,y)&0x7f);
  const int hitY=topFoliageY(w,h,x,grow);
  const bool settleOnTree=(hitY>=0 && (seed&7u)<4u);
  if(settleOnTree && y>=hitY) {
   if(prevY[i]!=cyc) {
    prevY[i]=cyc;
    canopy[x]+=0.55f;
    if(x>0 && topFoliageY(w,h,x-1,grow)>=0) canopy[x-1]+=0.28f;
    if(x<w-1 && topFoliageY(w,h,x+1,grow)>=0) canopy[x+1]+=0.28f;
   }
  } else {
   const int land=h-1-int(pile[x]); // first row of the drift (or the ground row)
   if(y>=land && prevY[i]!=cyc) { // reached the surface: lands once per fall
    prevY[i]=cyc;
    pile[x]+=.8f;
    if(x>0)pile[x-1]+=.3f;
    if(x<w-1)pile[x+1]+=.3f;
   }
  }
  fx[i]=x; fy[i]=(prevY[i]==cyc || (settleOnTree && y>=hitY)) ? -1 : y;
 }
 // Let steep steps slide sideways so the drift forms soft hills, then cap both ground & branch snow.
 for(int x=0;x+1<w;x++){
  const float d=pile[x]-pile[x+1];
  if(d>1.f){ const float m=(d-1.f)*.5f; pile[x]-=m; pile[x+1]+=m; }
  else if(d<-1.f){ const float m=(-d-1.f)*.5f; pile[x+1]-=m; pile[x]+=m; }
 }
 // AI: below section was generated by an AI
 // Saturated snow should retain a curved skyline instead of becoming a solid bar.
 for (int x = 0; x < w; x++) {
   const float cap = maxPile * (.52f + .48f * HolidaySnow::bank(x, w));
   if (pile[x] > cap) pile[x] = cap;
   if (canopy[x] > 1.f) canopy[x] = 1.f;
 }
 // AI: end
 // Draw: tree scene with settled bough snow, ground drift in front, then falling flakes in the sky.
 const uint32_t glint=ms/350;
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){
  uint32_t c=treePixel(w,h,x,y,ms,style,lights,ornaments);
  if(c==0) {
   c=skyStar(w,h,x,y,time);
  } else if(canopy[x]>0.04f && inFoliage(w,h,x,y,grow)) {
   const bool exposedTop=!inFoliage(w,h,x,y-1,grow);
   const bool frostEdge=!exposedTop && canopy[x]>0.62f && !inFoliage(w,h,x,y-2,grow);
   if(exposedTop || frostEdge) {
    float local=0.f;
    const float rad=boughRadius(w,h,y,grow,local);
    if(!isOrnamentOrGarland(w,h,x,y,rad,lights,ornaments)) {
     const uint32_t sc=(hash(uint32_t(x)*17u+uint32_t(y)*31u+glint)%17u==0)?rgb(255,255,255):rgb(205,230,255);
     const float a=exposedTop ? fminf(0.88f, canopy[x]*0.90f) : fminf(0.28f, (canopy[x]-0.62f)*0.75f);
     c=blendRgb(c, sc, a);
    }
   }
  }
  const int depth=h-1-y; // rows above the bottom
  const float fill=pile[x]-depth;
  if(fill>0.f){
   uint32_t s=(hash(uint32_t(x)*13u+uint32_t(y)*7u+glint)%29u==0)?rgb(255,255,255):rgb(185,212,245);
   if(fill<1.f) s=blendRgb(c, s, fill);
   c=s;
  }
  emit(x,y,c);
 }
 for(int i=0;i<count;i++){
  const int x=fx[i], y=fy[i];
  if(y>=0 && y<h-1-int(pile[x]) && treePixel(w,h,x,y,ms,style,lights,ornaments)==0)emit(x,y,rgb(155,190,235));
 }
}
}
