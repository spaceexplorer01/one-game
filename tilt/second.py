# A second, separate check. No symbolic order at all: polynomials are replaced by exact play at many k.
# 1) plain games for k = 4..140 (values below 70k), each written as run-length blocks; 2) are the block ends linear in k with one common list from some k on?
import sys
from array import array
A=[3,5,9,13,17,21,29,33,41,49,65,69];B=[1,1,3,5,5,7,9,11,11,13,19,19]
def play(k,N):
    G=[0]*(N+1)
    for n in range(k,N+1):
        r=n-k;H=G[:r+1];S=set(map(int.__xor__,H[:r//2+1],H[::-1]))
        g=0
        while g in S:g+=1
        G[n]=g
    return G
good=[];lists={}
for k in list(range(4,72))+[90,110,130]:
    G=play(k,70*k-1);z=[i for i,g in enumerate(G) if g==0]
    good.append(z[:k]==list(range(k)) and z[k:k+12]==[a*k-b for a,b in zip(A,B)])
    L=[];
    for n in range(len(G)):
        if n==0 or G[n]!=G[n-1]:
            a=-(-n//k);L.append((a,a*k-n,G[n]))
    lists[k]=L
ref=lists[130];first=max([k for k in lists if lists[k]!=ref],default=3)
print("conjecture true for all tested k:",all(good),len(good),"| one common list of blocks for every tested k >",first,"| blocks",len(ref))
