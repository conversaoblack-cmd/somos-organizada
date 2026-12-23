import React from 'react';
import {Composition, Folder, Still} from 'remotion';
import {CardMarca} from './biblioteca/CardMarca';
import {TesteCelular3D} from './composicoes/teste/TesteCelular3D';
import {TesteKit} from './composicoes/teste/TesteKit';
import {EstudoArquibancada} from './composicoes/apresentacao/EstudoArquibancada';
import {StyleframeProva} from './composicoes/apresentacao/StyleframeProva';
import {StyleframeCaixa} from './composicoes/apresentacao/StyleframeCaixa';
import {Apresentacao} from './composicoes/apresentacao/Apresentacao';
import {Socios} from './composicoes/socios/Socios';
import {DURACAO_SOCIOS} from './composicoes/socios/tempos';
import {SocioEmDia} from './composicoes/socio-em-dia/SocioEmDia';
import {DURACAO as DURACAO_SOCIO_EM_DIA} from './composicoes/socio-em-dia/tempos';
import {MundoEmDia, TesteGente} from './composicoes/socio-em-dia/MundoEmDia';
import {EstudoPorta} from './composicoes/festa/PortaFesta';
import {FORMATOS, FPS} from './formatos';
import {carregarFontes} from './marca/fontes';

carregarFontes();

/**
 * Registro de TODAS as composições. Peça nova: pasta em src/composicoes/<slug>/ e um <Folder> aqui,
 * com a principal e cada cena (connected compositions) para styleframe com `npx remotion still`.
 */
export const Root: React.FC = () => {
  const v = FORMATOS.vertical;
  return (
    <>
      <Folder name="Marca">
        {Object.values(FORMATOS).map((f) => (
          <Still
            key={f.id}
            id={`CardMarca-${f.id}`}
            component={CardMarca}
            defaultProps={{entrada: -40}}
            width={f.width}
            height={f.height}
          />
        ))}
      </Folder>
      <Folder name="Apresentacao">
        <Composition id="Apresentacao" component={Apresentacao} defaultProps={{audio: 'previa' as const}} durationInFrames={1350} fps={FPS} width={v.width} height={v.height} />
        <Composition id="EstudoArquibancada" component={EstudoArquibancada} durationInFrames={150} fps={FPS} width={v.width} height={v.height} />
        <Composition id="StyleframeCaixa" component={StyleframeCaixa} durationInFrames={90} fps={FPS} width={v.width} height={v.height} />
        <Composition id="StyleframeProva" component={StyleframeProva} durationInFrames={90} fps={FPS} width={v.width} height={v.height} />
      </Folder>
      <Folder name="Socios">
        <Composition id="Socios" component={Socios} durationInFrames={DURACAO_SOCIOS} fps={FPS} width={v.width} height={v.height} />
        <Composition id="SocioEmDia" component={SocioEmDia} durationInFrames={DURACAO_SOCIO_EM_DIA} fps={FPS} width={v.width} height={v.height} />
      </Folder>
      <Folder name="Festa">
        <Composition id="FestaPortaGancho" component={EstudoPorta} defaultProps={{cena: 'gancho' as const}} durationInFrames={90} fps={FPS} width={v.width} height={v.height} />
        <Composition id="FestaPortaVirada" component={EstudoPorta} defaultProps={{cena: 'virada' as const}} durationInFrames={90} fps={FPS} width={v.width} height={v.height} />
      </Folder>
      <Folder name="Testes">
        <Composition id="TesteGenteReal" component={() => <TesteGente.Provider value><MundoEmDia /></TesteGente.Provider>} durationInFrames={DURACAO_SOCIO_EM_DIA} fps={FPS} width={v.width} height={v.height} />
        <Composition id="TesteGenteCodigo" component={MundoEmDia} durationInFrames={DURACAO_SOCIO_EM_DIA} fps={FPS} width={v.width} height={v.height} />
        <Composition id="TesteKit" component={TesteKit} durationInFrames={180} fps={FPS} width={v.width} height={v.height} />
        <Composition
          id="TesteCelular3D"
          component={TesteCelular3D}
          durationInFrames={60}
          fps={FPS}
          width={v.width}
          height={v.height}
        />
      </Folder>
    </>
  );
};
