function calc(){
    let amt = document.getElementById("amount").value;
    let per = document.getElementById("tip").value;
    let ans = Number(amt) + (Number(amt) * (Number(per) / 100));
    let obj = document.getElementById("ans")
    obj.innerText = ans
}