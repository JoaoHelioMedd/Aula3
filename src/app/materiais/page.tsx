import Image from "next/image";

export default function materiais() {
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

      <center>
        <section className="caixaCor">
          <section className="caixaTexto">
            <ul className="list">
              <li>- Material: Fibra de carbono, plástico ou alumínio</li><br />
              <li>- Tamanho comum: 250 mm (padrão para drones simples)</li><br />
              <li>- Motores Brushless (4 unidades) - Tipo comum: 2204 ou 2205 para drones pequenos</li><br />
              <li>- Observação: Certifique-se de escolher motores compatíveis com o tamanho do frame</li><br />
              <li>- ESCs – Controladores Eletrônicos de Velocidade (4 unidades) - Amperagem comum: 20A a 30A - Função: Controlar a velocidade de cada motor</li><br />
              <li>- Hélices (2 pares – sentido horário e anti-horário) - Tamanho típico: 5” a 6” - Material: Plástico ou nylon</li><br />
              <li>- Controladora de Voo (Flight Controller) - Exemplos: F4, F7, CC3D, Naze32 - Função: Comandar estabilidade e direção</li><br />
              <li>- Bateria LiPo (1 unidade) - Tensão: 3S (11.1V) ou 4S (14.8V) - Capacidade: 1000–2200 mAh (dependendo do peso do drone)</li><br />
              <li>- Carregador de Bateria LiPo</li><br />
              <li>- Transmissor e Receptor (TX/RX) - Canais: mínimo de 4 (recomendado 6 ou mais) - Frequência comum: 2.4 GHz</li><br />
              <li>- Placa de Distribuição de Energia (PDB) - Alternativa: Alguns frames já vêm com PDB embutida</li><br />
              <li>- Cabos, conectores e solda</li><br />
              <li>- Fios de silicone AWG (12–18)</li><br />
              <li>- Conectores XT60 ou JST</li><br />
              <li>- Estanho e ferro de solda</li><br />
            </ul>

          </section>
        </section>
      </center>

    </body>
  );
}
