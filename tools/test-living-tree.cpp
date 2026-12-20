#include <cassert>
#include <cstdint>
#include <cstdio>
#include <utility>
#include <initializer_list>
#if __has_include("../wled00/living_tree.h")
#include "../wled00/living_tree.h"
int main() {
 unsigned frames=0;
 for (auto size : {std::pair<int,int>{1,1},{2,2},{4,4},{8,12},{11,13},{10,10},{12,16},{16,12},{24,32},{64,16}}) {
  for (int style=0;style<3;style++) for (uint32_t t : {0u,2000u,8000u,0xffffff00u}) {
   unsigned count=0;
   LivingTree::render(size.first,size.second,t,128,100,style,210,true,true,[&](int x,int y,uint32_t c){assert(x>=0&&x<size.first&&y>=0&&y<size.second);assert(c<=0xffffff);count++;});
   assert(count>=unsigned(size.first*size.second));frames++;
  }
 }
 assert(LivingTree::treePixel(12,16,6,14,2000,0,200,true)!=0); // trunk
 assert(LivingTree::treePixel(12,16,0,0,2000,0,200,true)==0); // black corner
 assert(LivingTree::treePixel(12,16,6,1,2000,0,200,true)!=0); // crown
 // Compact matrices need a broad skirt, with a one-pixel side margin.
 for (auto size : {std::pair<int,int>{10,10},{12,16}}) {
  for (int style=0;style<3;style++) {
   for (uint32_t ts : {0u, 100u, 3000u, 12000u, 25000u}) {
    int bottom=0,above=0;
    for(int x=0;x<size.first;x++) {
     bottom += LivingTree::treePixel(size.first,size.second,x,size.second-3,ts,style,210,true)!=0;
     above += LivingTree::treePixel(size.first,size.second,x,size.second-4,ts,style,210,true)!=0;
    }
    assert(bottom==size.first-2);
    assert(above>=size.first-4);
   }
  }
 }
 bool changes=false;
 for(int y=0;y<16;y++)for(int x=0;x<12;x++) changes |= LivingTree::treePixel(12,16,x,y,0,0,200,true)!=LivingTree::treePixel(12,16,x,y,1500,0,200,true);
 assert(changes);
 // Snow drift & branch snow: builds up on both ground and boughs while it snows, melts away when snow stops.
 {
  const int W=30,H=13;
  alignas(float) static uint8_t st[8+W*2*sizeof(float)+64] = {};
  assert(sizeof(st)==LivingTree::driftStateSize(W));
  const float* pile=reinterpret_cast<const float*>(st+8);
  const float* canopy=pile+W;
  auto totalPile=[&]{float s=0;for(int x=0;x<W;x++)s+=pile[x];return s;};
  auto totalCanopy=[&]{float s=0;for(int x=0;x<W;x++)s+=canopy[x];return s;};
  auto noop=[&](int x,int y,uint32_t c){assert(x>=0&&x<W&&y>=0&&y<H);assert(c<=0xffffff);};
  uint32_t t=0;
  for(int f=0;f<40*180;f++,t+=25) LivingTree::renderDrift(W,H,t,128,255,0,210,true,true,st,noop); // 3 min of heavy snow
  const float built=totalPile();
  const float builtCanopy=totalCanopy();
  assert(built>2.f);
  assert(builtCanopy>1.f);
  for(int x=0;x<W;x++) assert(pile[x]>=0.f && pile[x]<=LivingTree::driftMax(H)+1e-3f);
  for(int x=0;x<W;x++) assert(canopy[x]>=0.f && canopy[x]<=1.f+1e-3f);
  for(int f=0;f<40*600;f++,t+=25) LivingTree::renderDrift(W,H,t,128,255,0,210,false,true,st,noop); // 10 min, snow off
  assert(totalPile()==0.f);
  assert(totalCanopy()==0.f);
  printf("drift: built %.1f ground rows & %.1f branch snow across %d columns, fully melted after snow stopped\n",built,builtCanopy,W);
  // Style 2: snow cycles buildup (0..24s) then gentle thaw (24..36s) while the tree stays visible.
  t=0;
  for(int f=0;f<40*23;f++,t+=25) LivingTree::renderDrift(W,H,t,128,255,2,210,true,true,st,noop);
  const float peakPile=totalPile(), peakCanopy=totalCanopy();
  assert(peakPile>1.f && peakCanopy>0.5f);
  for(int f=0;f<40*12;f++,t+=25) LivingTree::renderDrift(W,H,t,128,255,2,210,true,true,st,noop);
  assert(totalPile()<peakPile*0.25f && totalCanopy()<peakCanopy*0.35f);
  printf("style 2 snow cycle: peak=(%.1f, %.1f) -> thawed=(%.1f, %.1f)\n",peakPile,peakCanopy,totalPile(),totalCanopy());
 }
 printf("PASS: %u frames; 10 geometries; 3 styles; bounds, clock wrap, silhouette, animation\n",frames);
}
#else
int main(){fputs("FAIL: Living Tree renderer is missing\n",stderr);return 1;}
#endif
