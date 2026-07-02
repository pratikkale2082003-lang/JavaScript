// $(document).ready(function() {
//     $("button").click(function() {
//         $("p").hide();
//     });
// });
// hide
$(document).ready(function() {
    $("#hidebtn").click(function() {
        $("p").hide();
    });
});


// show
$(document).ready(function() {
    $("#showbtn").click(function() {
        $("p").show();
    });
});

// toogle
$(document).ready(function(){
    $("#h3").click(function(){
       $("p").toggle()
    })
 })

// SlideDown
 $(document).ready(function(){
 $("#p2").click(function(){ 
$("p").slideDown("slow"); 
}) 
})

// slideUp
$(document).ready(function(){
    $("#slideup").click(function(){
        $("p").slideUp("slow")
    })
})


 $(document).ready(function(){
    $("#p33").click(function(){ 
       $("p").html("JQuery"); 
}) 
})


// $(document).ready(function(){
//     $("button").click(function(){
//         $("p"). remove();

        
//     })
// })