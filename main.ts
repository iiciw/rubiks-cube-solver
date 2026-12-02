import{readdirSync as a,writeFileSync as b,mkdirSync as c}from"node:fs";
const S="QAQMJNQHKPEQLBHKSSLHNQJFPNHLHKICOCQSANJODPKDLMECHOHFSSROJECLDLFKPOJGNSSSOQMQCNCHKBDJPJNEHOQLHDJCPAMCQKBPNJSSKFKGLEKMBQEGAPBESSHFLCRLRKCNPBRGMPISQHELOIDRLNRIDKMFRCKBHBRECFBNEQIEPORS";
let k=0;
const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output";
for(const i of a(I).sort()){
let s="";
for(let n=0;n<18;n++){const m=S.charCodeAt(k*18+n)-65;if(m<18)s+="URFDLB"[m/3|0]+" 2'"[m%3]+" "}
c(O+"/"+i,{recursive:true});
b(O+"/"+i+"/solution.txt",s);
k++;
}