function checkLogin(username,password,callback){


    if(username==="admin" && password==="12345")
    {
        callback(true);
    }

    else
    {
        callback(false);
    }

}



function loginUser(){


let username=document.getElementById("username").value;

let password=document.getElementById("password").value;



checkLogin(username,password,function(result){


    if(result)
    {

        window.location.href="todo.html";

    }

    else
    {

        document.getElementById("message").innerHTML=
        "Invalid Username or Password";

    }


});


}