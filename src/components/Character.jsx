import React from 'react'

function Character({character}) {
  return (
         <div className='text-center  card h-100 p-4 shadow-sm'>
            <h3 className='fs-5 fw-bold mb-3'> {character.name}</h3>
            <img className='img-fluid rounded-pill' src={character.image} alt={character.name} /> 
             <p>{character.origin.name}</p>
             <p className='mb-1'> <strong>Estado:</strong>: {character.status}</p>
             <p className='mb-3'> <strong>Especie:</strong> :{character.species}</p>

               {/* Botón Ver Detalle alineado abajo */}
            <div className='mt-auto pt-2'>
           <button 
            className='btn btn-primary w-100' 
            onClick={() => alert(`Cargando detalles de: ${character.name}`)}
            >
            Ver Detalle
           </button>
        </div>
          </div>
          
  );
}

export default Character;