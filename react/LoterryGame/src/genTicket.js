function genTicket(n)
{
    let arr=new Array(n)
   for(let i=0;i<n;i++)
   {
        arr[i]=Math.floor(Math.random()*10); 
   }
   return arr
}


function arrSum(arr){
    let sum=arr.reduce((sum,ele)=>sum+ele)
    return sum
}

export {genTicket,arrSum}