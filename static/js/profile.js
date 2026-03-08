// function previewImage(event) {
//         const file = event.target.files[0];
//         if (file) {
//           const imageURL = URL.createObjectURL(file);

//           const previewImg = document.getElementById("image-preview");
//           previewImg.src = imageURL;
//           previewImg.style.display = "block";

//           const profileImg = document.getElementById("profileImage");
//           if (profileImg) {
//             profileImg.src = imageURL;
//           }
//         }
//       }



function previewImage(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      const imageData = e.target.result; // Base64 image

      // Show preview
      $('#image-preview').attr('src', imageData).show();

      // Also update profile image at the top
      $('#profileImage').attr('src', imageData);
    };

    reader.readAsDataURL(file); // Convert to Base64
  }
}