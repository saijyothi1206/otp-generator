function generateotp(){
    let otp= 100000+Math.trunc(Math.random()*90000)

    alert("Your OTP is: "+otp)
}