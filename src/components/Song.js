import React, { Component } from "react";
import './Song.css';

//CLASE
// class Song extends Component {
//     render() {
//         const { titulo, artista, duracion } = this.props;
//         return (
//             <div className="song">
//                 <h3>{titulo}</h3>
//                 <p><strong>Artista</strong>{artista}</p>
//                 <p><strong>Duracion</strong>{duracion}</p>
//             </div>
//         );
//     }
// }

//FUNCION
function Song({ titulo, artista, duracion}){
    return (
        <div className="song">
            <h3>{titulo}</h3>
            <p><strong>Artista:</strong>{artista}</p>
            <p><strong>Duracion:</strong>{duracion}</p>
        </div>
    )
}

export default Song;