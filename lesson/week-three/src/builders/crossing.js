// Pure steering and settlement are shared by timed and step-by-step play.
export const lanes=[282,414,546],piers=[287,487,678]
export const ferryX=n=>79+682*n
export function passengers(round){
 return [[0,2,1],[2,0,2],[1,2,0],[1,0,1],[2,1,0],[0,1,2]][round%6]
}
export function newFerry(round=0){
 return {round,lane:1,at:0,paused:true,ports:passengers(round),passed:0,picked:[],done:false,paid:false}
}
export const boarded=f=>f.picked.reduce((sum,p)=>sum+p+1,0)
export function crossing(f,next){
 if(f.done||!Number.isFinite(next))return
 f.at=Math.min(1,Math.max(f.at,next))
 while(f.passed<3&&ferryX(f.at)>=piers[f.passed]-.001){
   if(f.lane===f.ports[f.passed])f.picked.push(f.passed)
   f.passed++
 }
 if(f.at===1){f.done=true;f.paused=true}
}
export function steer(f,to,step=false){
 if(!Number.isInteger(to)||to<0||to>2||f.done)return
 f.lane=to
 if(step)crossing(f,f.passed<2?(piers[f.passed]-79+11)/682:1)
 else f.paused=false
}
export function settle(s,f){
 if(!f.done||f.paid)return false
 f.paid=true
 s.city.riders=Math.min(9999,s.city.riders+boarded(f))
 return true
}
