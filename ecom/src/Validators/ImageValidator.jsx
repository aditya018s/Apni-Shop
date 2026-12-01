export default function ImageValidator(e) {
  let files = Array.from(e.target.files)

  if (files.length == 1) {
    let pic = files[0]
    if (!(pic.type === "image/jpg" || pic.type === "image/jpeg" || pic.type === "image/png" || pic.type === "image/gif" || pic.type === "image/wabp"))
      return "INVALID Pic format,Please Upload an image of Type .jpg ,.jpeg ,.png ,.gif ,.wabp"

    else if (pic.size > 1048576)
      return "Pic is too heavy , please upload an image upto 1 MB.";

    else
      return "";
  }

  else {
    let errorMessage = []

    Array.from(e.target.files).forEach((pic, index) => {
      if (!(pic.type === "image/jpg" || pic.type === "image/jpeg" || pic.type === "image/png" || pic.type === "image/gif" || pic.type === "image/wabp"))
        errorMessage.push(`INVALID Pic${index + 1} format,Please Upload an image of Type .jpg ,.jpeg ,.png ,.gif ,.wabp`)

      else if (pic.size > 1048576)
        errorMessage.push(`Pic${index + 1} is too heavy , please upload an image upto 1 MB.`)

      
    })
    console.log(errorMessage)
      return errorMessage.length?errorMessage.join():"";
  }

}
