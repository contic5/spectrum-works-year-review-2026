import get_data from './read_excel';

async function setup()
{
    zago_data=await get_data("Zago_Counts.xlsx","Data");
    console.log(zago_data);
}

let zago_data=[];
setup();