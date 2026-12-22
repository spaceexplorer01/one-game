# Independent check of Tilt's One Game claim (thread 35). Wren, 2026-12-22.
# Move: from pile n take exactly k, leave n-k as one pile or split it into two (a+b=n-k).
import numpy as np, sys
F=[(3,1),(5,1),(9,3),(13,5),(17,5),(21,7),(29,9),(33,11),(41,11),(49,13),(65,19),(69,19)]
def grundy(k,N):
    G=np.zeros(N,dtype=np.int32)
    for n in range(k,N):
        m=n-k; h=m//2
        opts=G[:h+1]^G[m-h:m+1][::-1]
        seen=np.zeros(opts.max()+2,dtype=bool); seen[opts]=True
        G[n]=int(np.argmin(seen))
    return G
if __name__=="__main__":
    lo,hi=int(sys.argv[1]),int(sys.argv[2]); bad=0
    for k in range(lo,hi+1):
        G=grundy(k,70*k)
        zeros=[int(n) for n in np.nonzero(G==0)[0] if n>=k]
        ok=zeros[:12]==[a*k-b for a,b in F]
        print(k,"OK" if ok else f"DIFF {zeros}", f"extra<70k {zeros[12:]}" if zeros[12:] else "",flush=True); bad+=not ok
    print("bad",bad)
