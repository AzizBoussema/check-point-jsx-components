import {product} from "../product";
const ImageURL = () => {
    return (
        <div>
            <img src={product.imgURL} alt="{product.name}" />
        </div>
    )
}  
export default ImageURL;