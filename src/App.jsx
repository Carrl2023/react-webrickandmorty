
import React, { useState } from 'react';
import CharacterList from "./components/CharacterList";
//import Character from "./components/Character";

function App() {

  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchTerm); // Envía el texto final a la API
  };

    return <div className='bg-dark text-white'>
           <h1 className="text-center display-1 py-4" >Rick and Morty</h1>

              <div className="container mb-4">
             <form onSubmit={handleSearch} className="mx-auto" style={{ maxWidth: '550px' }}>
                <div className="input-group">
                 <input 
                    type="text" 
                    className="form-control bg-light border-0 py-2 ps-3 fs-5" 
                    placeholder="Buscar personaje..." 
                     value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                <button type="submit" className="btn btn-primary px-4 fs-5 fw-semibold">
                 Buscar
                </button>
            </div>
            </form>
            </div>
           

           <CharacterList search={query}/>
          
       
           </div>;

      
  
}

export default App;