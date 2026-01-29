const validate = ()=>{
    const username = document.contact.username.value;
    const mobile = document.contact.mobile.value;
    const nameError = document.getElementById("nameError")
    const mobileError = document.getElementById("mobileError")
    let namestatus = false;
    let mobilestatus = false;
    const alphaExp = /^[a-zA-Z]+$/;
    const numExp = /^[0-9]+$/;
    //Name validation
  if (username == "") {
    nameError.textContent = 'Name is Mandatory'
  }
  else{
    if (username.match(alphaExp)) {
        namestatus = true;
        nameError.textContent =''; 
    }
    else{
        nameError.textContent ='Only alphabets are allowed'; 
    }
  }

    //mobile validation
    if (mobile === "") {
        mobileError.textContent = 'Mobile Number is Mandatory'
      }
      else{
        if (mobile.match(numExp)) {
            if (mobile.length === 10) {
               mobilestatus = true;
               mobileError.textContent =''; 
            }
            else{
                mobileError.textContent ='Mobile Number should be 10 digits long'
            }
        }
        else{
            mobileError.textContent ='Only numbers are allowed'; 
        }
      }
  //return
  if (namestatus && mobilestatus) {
    return true;
  }
  else{
    return false;
  }
}