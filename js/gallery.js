function upDate(previewPic){

    var imageDisplay = document.getElementById("image");
    // 1
    imageDisplay.style.backgroundImage = "url('" + previewPic.src + "')";
    // 2
    imageDisplay.innerHTML = previewPic.alt;
  
	}

function unDo(){

	var display = document.getElementById("image");
    // 1
	display.style.backgroundImage = "url('')";
    // 2
	display.innerHTML = "Hover over or focus on an image below to display here.";
		
	}

function addTabfocus(){
    console.log("addTabfocus called!");
    
    var images = document.getElementsByClassName("preview");

    for (var i = 0; i < images.length; i++) {
		images[i].setAttribute("tabindex", "0");
	}

}