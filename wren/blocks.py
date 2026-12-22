# Wren's block list for the One Game below 70k, derived from my own plain-rule arrays
# (g268.bin, g300.bin), edges as a*k-b. Then a checker that verifies the list by
# interval logic alone (no game play) for every k in a range.
import numpy as np, sys
def runs(G,lim):
    s=0; out=[]
    for n in range(1,lim+1):
        if n==lim or G[n]!=G[s]: out.append((s,n,int(G[s]))); s=n
    return out
def derive():
    A=np.fromfile('g268.bin',np.uint16); B=np.fromfile('g300.bin',np.uint16)
    ra=runs(A,70*268-19+1); rb=runs(B,70*300-19+1)  # stop just past 70k-19
    assert [r[2] for r in ra]==[r[2] for r in rb], (len(ra),len(rb))
    bl=[]
    for (s1,e1,v),(s2,e2,_) in zip(ra,rb):
        def ab(x1,x2):
            a=(x2-x1)//32; assert a*32==x2-x1; return a, a*300-x2
        bl.append((ab(s1,s2),ab(e1,e2),v))
    return bl
def check(bl,k):
    S=[a*k-b for (a,b),_,_ in bl]; E=[a*k-b for _,(a,b),_ in bl]; V=[v for *_,v in bl]
    if S[0]!=0 or any(E[i]!=S[i+1] for i in range(len(bl)-1)) or any(E[i]<=S[i] for i in range(len(bl))): return 'order'
    top=E[-1]
    # reach[u] = list of intervals [lo,hi] of n where value u is an option
    reach={}
    for i in range(len(bl)):
        for j in range(i,len(bl)):
            lo=S[i]+S[j]+k
            if lo>=top: break
            hi=E[i]+E[j]-2+k
            reach.setdefault(V[i]^V[j],[]).append((lo,hi))
    for u in reach: reach[u].sort()
    for i in range(len(bl)):
        s,e,v=S[i],E[i]-1,V[i]
        if i==0:
            if v!=0 or E[0]!=k: return 'first'
            continue
        for lo,hi in reach.get(v,[]):
            if lo<=e and hi>=s: return f'block {i} hit by {v}'
        for u in range(v):
            x=s
            for lo,hi in reach.get(u,[]):
                if lo>x: break
                if hi>=x: x=hi+1
                if x>e: break
            if x<=e: return f'block {i} missing {u} at {x}'
    return None
if __name__=='__main__':
    bl=derive(); print(len(bl),'blocks; last',bl[-1])
    zs=[(s) for s,_,v in bl if v==0]; print('zeros',zs)
    lo,hi=int(sys.argv[1]),int(sys.argv[2]); bad=[]
    for k in range(lo,hi+1):
        r=check(bl,k)
        if r: bad.append((k,r))
    print('checked',lo,hi,'bad',len(bad),bad[:5])
    import pickle; pickle.dump(bl,open('wrenblocks.pkl','wb'))
