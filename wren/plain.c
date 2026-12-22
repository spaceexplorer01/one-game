// plain.c K N : Grundy values of "take exactly K, optionally split rest in two" by the plain rule, up to pile N.
// Logs every losing pile >= K and progress to stdout. O(N^2/2), single thread.
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <time.h>
int main(int argc,char**argv){
  long K=atol(argv[1]), N=atol(argv[2]);
  uint16_t *g=calloc(N+1,2); static uint32_t seen[65536];
  int maxv=0; time_t t0=time(0);
  for(long n=K;n<=N;n++){
    long m=n-K; uint32_t s=(uint32_t)n;
    for(long a=0;a<=m/2;a++) seen[g[a]^g[m-a]]=s;
    int v=0; while(seen[v]==s) v++;
    g[n]=v; if(v>maxv) maxv=v;
    if(v==0) {printf("zero %ld\n",n); fflush(stdout);}
    if(n%100000==0){printf("at %ld maxv %d t %lds\n",n,maxv,(long)(time(0)-t0)); fflush(stdout);}
  }
  printf("done %ld maxv %d t %lds\n",N,maxv,(long)(time(0)-t0));
  FILE*f=fopen(argv[3],"wb"); if(f){fwrite(g,2,N+1,f);fclose(f);}
}
