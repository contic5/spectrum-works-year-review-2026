import Chart from 'chart.js/auto';

export function make_chart(target_chart:Chart | null,target_canvas: HTMLCanvasElement,data:any,chart_title:string)
{
    if (target_chart != null) {
    target_chart.destroy();
    }

    let max_val=0;

    //Loop through dataset points. Track highest point on graph.
    console.log(data.datasets);
    for(let i=0;i<data.datasets.length;i++)
    {
        for(let value of data.datasets[i].data)
        {
            max_val=Math.max(max_val,parseInt(value));
        }
    }
    console.log(max_val);

    //Make the y endpoint 1.1 * the maximum value so the maximum value is shown on the graph.
    max_val*=1.1;
    max_val=Math.ceil(max_val/1000)*1000;

    target_chart=new Chart(
            target_canvas,
            {
              type: 'bar',
              data: data as any,
              options:
              {
                scales: 
                {
                  y: {
                    min: 0,
                    max: max_val,
                    ticks: 
                    {
                      // Appends % symbol to the y-axis grid text
                      callback: function(value) 
                      {
                        return value;
                      }
                    }
                  }
                },
                plugins:
                {
                  title:{
                    display: true,
                    text: chart_title
                  }
                }
              },
            }
        );

    return target_chart;
}