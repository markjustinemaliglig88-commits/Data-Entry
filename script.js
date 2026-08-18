const scriptURL = "https://script.google.com/macros/s/AKfycbxi4EwsQo91JPl-jE968iZmtxCMI2ZazvWAJcgXVnTi0n0iKFvAGFL1n1VJ9E70V8wEsA/exec"; 
 
document.getElementById("saveButton").addEventListener("click", function() { 
 
    const usn = document.getElementById("usn").value; 
    const name = document.getElementById("name").value; 
    const program = document.getElementById("program").value; 
 
    if (!usn || !name || !program) { 
        alert("MAG FILL UP KA NGANI."); 
        return; 
    } 
 
    const formData = { 
        usn: usn, 
        name: name, 
        program: program 
    }; 
 
    fetch(scriptURL, { 
        method: "POST", 
        redirect: "follow", 
        headers: { 
            "Content-Type": "text/plain;charset=utf-8" 
        }, 
        body: JSON.stringify(formData) 
    }) 
    .then(response => response.text()) 
    .then(result => { 
        alert("NA-SAVE NA ANG STUDENT! ✅"); 
    }) 
    .catch(error => { 
        alert("Error: " + error); 
    }); 
 
});

