import Image from "next/image";

export default function Home() {
  return (
   <body>
       <nav>
      <h1 className="titulo">DroneMaker</h1>
      <ul className="lN">

        <li><a href="../">Home</a></li>
        <li><a href="/materiais">Materiais</a></li>
        <li><a href="/especializado">Especializado</a></li>
        
      </ul>
    </nav>

    <section className="caixaTexto">
      <ul>
        <li>Drone caseiro, rapido e facil, faça você MESMO!!!</li>
      </ul>
    </section>

    <center>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/hbTvThjKlUk?si=ll-i_FnamL8WekzF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </center>



   </body>
    
  );
}
