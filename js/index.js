var signupName = document.querySelector("#signupName")
var signupEmail = document.querySelector("#signupEmail")
var signupPassword = document.querySelector("#signupPassword")
var signinEmail = document.querySelector("#signinEmail")
var signinPassword = document.querySelector("#signinPassword")
var btn = document.querySelector("#btn")
var username = localStorage.getItem('sessionusername')
if(username){
    document.querySelector("#username").innerHTML = "Welcome " + username
}
console.log(btn)
var signUpArray = []
if(localStorage.getItem('users') == null)
{
    signUpArray = []

}
else{
    signUpArray = JSON.parse(localStorage.getItem('users'))
}

function isEmpty(){
    if(signupName.value == "" || signupEmail.value == "" || signupPassword.value == "")
    {
        return false;
    }
    else{
        return true;
    }
}

   function isEmailExist(){
    for(var i =0 ; i <signUpArray.length; i++)
    {
        if(signUpArray[i].email.toLowerCase() == signupEmail.value.toLowerCase())
        {
            return false;
        }
    }
   }

   function signUp()
   {
    if(isEmpty() == false)
    {
             document.getElementById('exist').innerHTML = '<span class="text-danger m-3">All inputs is required</span>'
        return false
    }
     var signUp = {
        email: signupEmail.value ,
        name: signupName.value ,
        password: signupPassword.value
    }
    
    if(signUpArray.length == 0)
    {
        signUpArray.push(signUp)
         localStorage.setItem('users', JSON.stringify(signUpArray))
        document.getElementById('exist').innerHTML = '<span class="text-success m-3">Success</span>'
        return true
    }
     
     if (isEmailExist() == false) {
        document.getElementById('exist').innerHTML = '<span class="text-danger m-3">email already exists</span>'

    } else {
        signUpArray.push(signUp)
        localStorage.setItem('users', JSON.stringify(signUpArray))
        document.getElementById('exist').innerHTML = '<span class="text-success m-3">Success</span>'

    }

   }
    
   
    function isLoginEmpty(){
        if(signinEmail.value == "" || signinPassword.value == "" )
        {
          return false
        }
        else{
            return true
        }
    }

     btn.addEventListener("click",function(){
        
        if(isLoginEmpty() == false)
        {
             document.getElementById('incorrect').innerHTML = '<span class="text-danger m-3">All inputs is required</span>'
             return false

        }
        var found = false;

        for(var i =0; i < signUpArray.length; i++ )
        {


            if(signUpArray[i].email.toLowerCase() == signinEmail.value.toLowerCase() && signUpArray[i].password == signinPassword.value)
            {
                  localStorage.setItem('sessionusername', signUpArray[i].name)
                found = true
                
            }

          
        }
            if(found == true)
            {
              
                btn.href = "./logedpage.html"
                
            }
            else{
                document.getElementById('incorrect').innerHTML = '<span class="p-2 text-danger">incorrect email or password</span>'
               return false;
            }
           
        
     })

     function logout()
     {
        localStorage.removeItem('sessionusername')
     }

 