// const original_ans=["Sachin Tendulkar","West Indies","Sachin Tendulkar","264"]
const obj={
    q1:"Sachin Tendulkar",
    q2:"West Indies",
    q3:"Sachin Tendulkar",
    q4:"264"
}
const form=document.getElementById('Quiz')
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const data=new FormData(form)
    // for(let [key,value]of data.entries())
    //     console.log(key,value)
    // const ans=Array.from(data.values())
    let result=0;
    for(let [key,value] of data.entries())
    {
        if(value===obj[key])
            result=result+5;
    }
    // for(let i=0;i<ans.length;i++)
    // {
    //     if(ans[i]==original_ans[i])
    //         result=result+5;  
    // }
    // console.log(result)
    const score=document.getElementById('Score')
    score.innerText=`Score:${result}`;
    // document.getElementById('container').append(score);
})