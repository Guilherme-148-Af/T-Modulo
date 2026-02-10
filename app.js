const { createApp } = Vue;

createApp({
  data() {
    return {
      openIndex: null,
      showScrollTop: false,

      media: {
        videos: [
          {
            title: "Fetch–Decode–Execute Cycle (vídeo)",
            note: "Ciclo de instrução: buscar, descodificar, executar.",
            embedUrl: "https://www.youtube-nocookie.com/embed/ByllwN8q2ss?rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=1"
          },
          {
            title: "Fetch Decode Execute (mais detalhado)",
            note: "Mostra registos (PC/IR) e o papel da unidade de controlo.",
            embedUrl: "https://www.youtube-nocookie.com/embed/jFDMZpkUWCw?rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=1"
          }
        ],
        images: [
  {
    title: "Diagrama: Fetch–Decode–Execute",
    note: "Fluxo visual do ciclo de instrução: Fetch → Decode → Execute.",
    imgUrl: "assets/fetch-decode-execute.png",
    fallback: "assets/fetch-decode-execute.png",
    source: "Imagem local"
  }
]

      },

      sections: [
        {
          id: "objetivos",
          title: "Objetivos do Projeto",
          desc: "Objetivos focados no funcionamento interno do computador e no processamento computacional.",
          cards: [
            {
              tag: "Objetivo",
              title: "Compreender e explicar o funcionamento interno de um computador",
              body: `
                <p>
                  Um computador processa tarefas executando instruções em linguagem máquina.
                  O núcleo é o ciclo <strong>Fetch → Decode → Execute</strong>, repetido milhões/biliões de vezes por segundo.
                </p>
                <ul>
                  <li><strong>Fetch:</strong> buscar instruções (cache/RAM) usando o PC.</li>
                  <li><strong>Decode:</strong> interpretar opcode e preparar operandos/sinais.</li>
                  <li><strong>Execute:</strong> ALU/FPU executa, pode haver LOAD/STORE e branches.</li>
                </ul>
                <div class="mini">
                  <strong>Porque isto importa:</strong> se a CPU “espera” pela RAM (cache miss), perde desempenho.
                </div>
              `
            },
            {
              tag: "Objetivo",
              title: "Relacionar CPU, memória e dispositivos de entrada/saída",
              body: `
                <p>
                  O processamento computacional é um fluxo entre <strong>CPU</strong>, <strong>memória</strong> e <strong>E/S</strong>.
                  A CPU executa, a memória armazena e a E/S move dados para dentro/fora do sistema.
                </p>
                <ul>
                  <li><strong>Interrupções:</strong> avisos de eventos (rede, teclado, disco).</li>
                  <li><strong>DMA:</strong> transfere blocos para RAM sem CPU copiar byte a byte.</li>
                  <li><strong>Barramentos:</strong> dados, endereços e controlo ligam os componentes.</li>
                </ul>
              `
            },
            {
              tag: "Objetivo",
              title: "Descrever tarefas computacionais e o seu ciclo de execução",
              body: `
                <p>
                  Uma tarefa computacional (algoritmo) vira instruções como <strong>LOAD</strong>, <strong>OP</strong>, <strong>STORE</strong> e <strong>BRANCH</strong>.
                  O desempenho depende de localidade (cache) e do custo de E/S.
                </p>
                <div class="mini">
                  <strong>Exemplo:</strong> ordenar lista → CMP + JUMP + LOAD/STORE repetidamente.
                </div>
              `
            },
            {
              tag: "Objetivo",
              title: "Aplicar conceitos de arquitetura e organização de computadores",
              body: `
                <p>
                  <strong>Arquitetura</strong> (ISA) descreve o que a CPU oferece (instruções/registos).
                  <strong>Organização</strong> descreve como é implementado (ALU, cache, pipeline, prefetch).
                </p>
                <div class="example">
                  “ADD existe” = arquitetura; “ADD executa na ALU em N ciclos” = organização.
                </div>
              `
            }
          ]
        },
        {
          id: "conteudos",
          title: "Conteúdos Obrigatórios",
          desc: "Tópicos obrigatórios com foco em execução, movimentação de dados e desempenho.",
          cards: [
            {
              tag: "Obrigatório",
              title: "Organização de um computador",
              body: `
                <p>
                  CPU, memória e E/S comunicam por barramentos (dados/endereço/controlo).
                  A organização define onde estão caches, controladores e como os acessos são coordenados.
                </p>
                <ul>
                  <li><strong>Dados:</strong> valores</li>
                  <li><strong>Endereços:</strong> onde ler/escrever</li>
                  <li><strong>Controlo:</strong> sinais (Read/Write, interrupções)</li>
                </ul>
              `
            },
            {
              tag: "Obrigatório",
              title: "Fase de execução de uma tarefa",
              body: `
                <p>
                  O ciclo de instrução (<strong>Fetch–Decode–Execute</strong>) é a base da execução.
                  Em CPUs modernas há <strong>pipeline</strong>, o que permite sobrepor fases para aumentar throughput.
                </p>
                <div class="mini">
                  <strong>Limitações típicas:</strong> cache misses e branch mispredicts “quebram” o pipeline.
                </div>
              `
            },
            {
              tag: "Obrigatório",
              title: "Unidade de memória",
              body: `
                <p>
                  A hierarquia de memória (registos → cache → RAM → SSD/HDD) existe para reduzir latência média.
                  A cache explora <strong>localidade temporal</strong> e <strong>espacial</strong>.
                </p>
                <div class="example">
                  Percorrer um array sequencialmente tende a ser mais rápido do que acessos aleatórios.
                </div>
              `
            },
            {
              tag: "Obrigatório",
              title: "Processador",
              body: `
                <p>
                  A CPU integra UC, ALU/FPU, registos e caches. O desempenho depende de:
                  pipeline, hierarquia de memória e eficiência da E/S (interrupções/DMA).
                </p>
              `
            }
          ]
        }
      ]
    };
  },

  computed: {
    // ✅ sem pesquisa: devolve sempre tudo
    filteredSections() {
      return this.sections;
    }
  },

  methods: {
    uid(si, ci) { return `${si}-${ci}`; },
    isOpen(si, ci) { return this.openIndex === this.uid(si, ci); },
    toggle(si, ci) {
      const id = this.uid(si, ci);
      this.openIndex = (this.openIndex === id) ? null : id;
    },

    openAll() { this.openIndex = "*"; },
    closeAll() { this.openIndex = null; },
    isOpenAll() { return this.openIndex === "*"; },

    onScroll() {
      this.showScrollTop = (window.scrollY || document.documentElement.scrollTop) > 300;
    },
    scrollTop() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    onImgError(img, e) {
      if (img.fallback && e.target.src !== img.fallback) {
        e.target.src = img.fallback;
      }
    },

    buildCharts() {
      const ctx1 = document.getElementById("chartLatency");
      if (ctx1 && window.Chart) {
        new Chart(ctx1, {
          type: "bar",
          data: {
            labels: ["Registos", "L1", "L2", "L3", "RAM", "SSD", "HDD"],
            datasets: [{
              label: "Latência típica (escala relativa)",
              data: [1, 4, 14, 47, 330, 800, 16000]
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true } },
            scales: {
              y: {
                type: "logarithmic",
                title: { display: true, text: "Escala log (quanto maior, mais lento)" }
              }
            }
          }
        });
      }

      const ctx2 = document.getElementById("chartAAT");
      if (ctx2 && window.Chart) {
        new Chart(ctx2, {
          type: "line",
          data: {
            labels: ["0%", "5%", "10%", "20%", "30%", "40%"],
            datasets: [{
              label: "Latência média (quanto mais misses, pior)",
              data: [4, 6, 8, 14, 22, 35],
              tension: 0.35
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true } },
            scales: {
              y: { title: { display: true, text: "Latência média (unidades relativas)" } },
              x: { title: { display: true, text: "Miss rate (cache)" } }
            }
          }
        });
      }
    }
  },

  mounted() {
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.$nextTick(() => this.buildCharts());
  },

  beforeUnmount() {
    window.removeEventListener("scroll", this.onScroll);
  },

  template: `
    <header class="topbar">
      <div class="brand">
        <div class="logo" aria-hidden="true">🧠</div>
        <div class="brand-text">
          <h1>Processamento Computacional</h1>
          <p>Vue 3 • Multimédia • Gráficos</p>
        </div>
      </div>

      <nav class="nav">
        <a href="#objetivos">Objetivos</a>
        <a href="#conteudos">Conteúdos</a>
        <a href="#multimedia">Multimédia</a>
        <a href="#graficos">Gráficos</a>
        <a href="#resumo">Resumo</a>
      </nav>
    </header>

    <main class="container">

      <!-- ✅ barra de pesquisa removida; mantemos só botões -->
      <section class="control-panel">
        <div class="left">
          <h2>Controlo</h2>
          <p>Abrir/fechar todos os tópicos de forma rápida.</p>
        </div>

        <div class="controls">
          <button class="btn primary" type="button" @click="openAll">Abrir tudo</button>
          <button class="btn" type="button" @click="closeAll">Fechar tudo</button>
        </div>
      </section>

      <section
        v-for="(sec, si) in filteredSections"
        :key="sec.id"
        class="section"
        :id="sec.id"
      >
        <header class="section-header">
          <h2>{{ sec.title }}</h2>
          <p>{{ sec.desc }}</p>
        </header>

        <div class="grid">
          <article
            v-for="(card, ci) in sec.cards"
            :key="card.title"
            class="card collapsible"
            :class="{ open: isOpenAll() || isOpen(si, ci) }"
          >
            <button class="card-head" type="button" @click="toggle(si, ci)">
              <span class="tag">{{ card.tag }}</span>
              <h3>{{ card.title }}</h3>
              <span class="chev" aria-hidden="true">▾</span>
            </button>

            <div class="card-body" v-html="card.body"></div>
          </article>
        </div>
      </section>

      <!-- MULTIMÉDIA -->
      <section id="multimedia" class="section">
        <header class="section-header">
          <h2>Multimédia</h2>
          <p>Vídeos e imagens diretamente ligados ao ciclo de instrução e ao processamento computacional.</p>
        </header>

        <div class="media-grid">
          <article class="media-card" v-for="v in media.videos" :key="v.embedUrl">
            <div class="media-head">
              <h3>{{ v.title }}</h3>
              <span>{{ v.note }}</span>
            </div>
            <div class="media-body">
              <iframe
                class="embed"
                :src="v.embedUrl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
          </article>

          <article class="media-card" v-for="img in media.images" :key="img.imgUrl">
            <div class="media-head">
              <h3>{{ img.title }}</h3>
              <span>{{ img.source }}</span>
            </div>
            <div class="media-body">
              <img
                class="figure"
                :src="img.imgUrl"
                :alt="img.title"
                @error="onImgError(img, $event)"
              />
              <div class="caption">{{ img.note }}</div>
            </div>
          </article>
        </div>
      </section>

      <!-- GRÁFICOS -->
      <section id="graficos" class="section">
        <header class="section-header">
          <h2>Gráficos</h2>
          <p>Visualizações para compreender latência e impacto de cache (conceitos fundamentais de desempenho).</p>
        </header>

        <div class="media-grid">
          <article class="media-card">
            <div class="media-head">
              <h3>Latência por nível da memória</h3>
              <span>escala logarítmica</span>
            </div>
            <div class="media-body">
              <div class="chart-wrap" style="height:320px;">
                <canvas id="chartLatency"></canvas>
              </div>
              <div class="caption">
                Quanto mais longe da CPU (registos → cache → RAM → SSD/HDD), maior a latência e maior o custo no processamento.
              </div>
            </div>
          </article>

          <article class="media-card">
            <div class="media-head">
              <h3>Miss rate vs latência média</h3>
              <span>conceito de AAT</span>
            </div>
            <div class="media-body">
              <div class="chart-wrap" style="height:320px;">
                <canvas id="chartAAT"></canvas>
              </div>
              <div class="caption">
                À medida que aumentam os misses de cache, a CPU depende mais da RAM e a latência média cresce rapidamente.
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="resumo" class="section">
        <header class="section-header">
          <h2>Resumo</h2>
          <p class="summary">
            <strong>Processamento computacional</strong> = CPU executa instruções (Fetch–Decode–Execute),
            dados circulam na hierarquia de memória (registos → cache → RAM → armazenamento),
            e E/S fornece/consome informação (interrupções/DMA).
          </p>
        </header>
      </section>

      <button class="fab" :class="{ show: showScrollTop }" @click="scrollTop" aria-label="Voltar ao topo" title="Voltar ao topo">
        ↑
      </button>
    </main>
  `
}).mount("#app");
