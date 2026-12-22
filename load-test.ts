import http from "k6/http";
import {check,sleep} from "k6"

export const options={
    stages:[
       { duration:"5s",target:30},
       {duration:"10s",target:30},
       {duration:"5s",target:0}
    ],
    thresholds:{
        http_req_duration:["p(95)<500"],
        http_req_failed:["rate<0.01"]
    },
}

export default function (){
    const res=http.get("http://localhost:3000/api/health");

    check(res,{"status is 200":()=>res.status===200});
    sleep(1);
}