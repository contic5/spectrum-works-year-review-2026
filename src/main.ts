import get_data from './read_excel';
import { make_chart } from './make_charts';
import type { Chart } from 'chart.js';
async function setup()
{
    zago_data=await get_data("Zago_Counts.xlsx","Data");
    console.log(zago_data);

    let zago_month_counts=new Array(12).fill(0);
    for(let zago_job of zago_data)
    {
        zago_month_counts[zago_job["Month"]-1]+=zago_job["Count"];
    }
    
    const data = {    
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [{
      label: 'Monthly Zago',
      data: zago_month_counts,
      borderWidth: 1
    }]};

    let zago_results_canvas=document.getElementById("zago_results_canvas") as HTMLCanvasElement;
    zago_chart=make_chart(zago_chart,zago_results_canvas,data,"Zago By Month");
}

let zago_data=[];
let zago_chart:Chart|null=null;
setup();