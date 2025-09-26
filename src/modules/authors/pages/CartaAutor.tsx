import React from "react";
import Image from "next/image";
//
//{"id":1000,
// "birthDate":"1965-07-31",
// "name":"J.K. Rowling",
// "description":"Joanne Rowling, who writes under the pseudonyms J. K. Rowling and Robert Galbraith, is an English writer, film producer and screenwriter, best known as the author of the Harry Potter series of books.",
// "image":"https://static1.mujerhoy.com/www/multimedia/202007/20/media/cortadas/jk-rowling-polemica-transfobia-k0TB-U110849049600hyD-624x936@MujerHoy.jpg",
// "books":[{"id":1000,"name":"Harry Potter and the Philosophers stone","isbn":"9786073193894","image":"https://images-na.ssl-images-amazon.com/images/I/81-Q4oeHicL.jpg","publishingDate":"1997-06-26","description":"Harry Potter has been orphaned and lives at home with his abominable aunt and uncle and his unbearable cousin Dudley.","editorial":{"id":1000,"name":"BLOOMSBURY"}},{"id":1008,"name":"Harry Potter and the Cursed Child","isbn":"9781338216660","image":"https://m.media-amazon.com/images/I/51G+WN7UghL.jpg","publishingDate":"2017-07-25","description":"While Harry grapples with a past that refuses to stay where it belongs, his youngest son Albus must struggle with the weight of a family legacy he never wanted.","editorial":{"id":1006,"name":"Pottermore Publishing"}}],
// "prizes":[{"id":1000,"premiationDate":"2010-01-01","name":"prize1","description":"prize1 desc","organization":{"id":1000,"name":"org1","tipo":"PUBLICA"}}]}
//

interface CardAutor{
    id: number;
    birthDate: string;
    name: string;
    description: string;
    image: string
}

const CartaAutor = ({name, birthDate, description, image, id}: CardAutor) => {
    return(
        <div className = "flex gap-2 rounder-lg w-full">
            {/* No se pudo usar el componente Image de next porque las imagenes pueden venir de urls cualquiera*/}
            <img src={image} alt={name} className="w-40 h-40 object-cover rounded-full" />  
            
            <h3 className="font-bold text-center w-full">{name}</h3>
            <p className="font-semibold text-center w-full">{birthDate}</p>
            <p className="text-center w-full">{description}</p>
            <button></button>
        </div>
    )

}

export default CartaAutor;