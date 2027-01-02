<template>

  <q-page class="pv-pagina pv-tema-virtude">
    <div class="pv-conteudo">
      <header class="pv-cabecalho">
        <div class="pv-cabecalho__texto">
          <p class="pv-eyebrow">Bora virar o Braum!</p>
          <h1 class="pv-titulo">Academia</h1>
          <p class="pv-subtitulo">Planejamento dos treinos !</p>
        </div>
      </header>
      <calendario :eventos="dadosCalendario" v-model="dataSelecionada" class="q-mb-xl" />

      <div v-if="carregando" class="row justify-center q-pa-xl">
        <q-spinner color="green-8" size="48px" />
      </div>

      <div v-else class="column q-gutter-y-md">
        <q-card v-for="treino in treinos" :key="treino.id_tipo_treino_dia" flat bordered class="card-treino">
          <q-expansion-item group="treinos" hide-expand-icon header-class="treino-header">
            <template #header>
              <q-item-section>
                <q-item-label class="treino-nome">
                  {{ treino.nome_tipo_treino_dia }}
                </q-item-label>

                <q-item-label caption class="treino-descricao">
                  {{ treino.exercicios.length }} exercícios
                  <span v-if="treino.proximo_treino"> · Hoje</span>
                </q-item-label>
              </q-item-section>

              <q-item-section side>
                <q-btn unelevated no-caps label="Iniciar" class="botao-iniciar" @click.stop="iniciarTreino(treino)" />
              </q-item-section>
            </template>

            <q-separator class="separador" />

            <template v-for="(grupo, index) in treino.grupos" :key="grupo.nome">
              <q-separator v-if="index > 0" inset class="separador" />

              <q-list dense class="lista-exercicios">
                <q-item-label header class="grupo-titulo">
                  {{ grupo.nome }}
                </q-item-label>

                <q-item v-for="exercicio in grupo.exercicios" :key="exercicio.id_treino_dia_exercicio"
                  class="item-exercicio">
                  <q-item-section>
                    <q-item-label class="exercicio-nome">
                      {{ exercicio.nome_exercicio }}
                    </q-item-label>
                  </q-item-section>

                  <q-item-section side>
                    <div class="exercicio-serie">
                      {{ exercicio.qtde_serie }} × {{ exercicio.qtde_repeticao }}
                    </div>
                  </q-item-section>
                </q-item>
              </q-list>
            </template>
          </q-expansion-item>
        </q-card>
      </div>
      <div v-if="treinos.length === 0" class="estado-vazio">
        <div class="estado-vazio-titulo">Nenhum treino encontrado</div>
        <div class="estado-vazio-texto">
          Seus treinos cadastrados aparecerão aqui.
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import calendario from '../components/calendario.vue'
import { TreinoDiaInterface } from '../interface/treinoDiaInterface'
import { getDadosTelaInicial } from '../../services/academiaTreinoDia/getDadosTelaInicial'
import { getCalendarioAcademia } from '../../services/calendario/academia'
import "../css/academia.scss"
import "../css/style.scss"
import { CalendarioEventoInterface } from '@/interface/calendarioEventoInterface'

const dataSelecionada = ref('')

const dadosCalendario = ref<CalendarioEventoInterface[]>([])
const dados = ref<TreinoDiaInterface[]>([])
const carregando = ref(true)
const router = useRouter()

const treinos = computed(() =>
  dados.value.map((treino) => {
    const nomes = [...new Set(treino.exercicios.map((e) => e.nome_tipo_treino))]

    return {
      ...treino,
      grupos: nomes.map((nome) => ({
        nome,
        exercicios: treino.exercicios.filter((e) => e.nome_tipo_treino === nome),
      })),
    }
  }),
)

function iniciarTreino(treino: TreinoDiaInterface) {
  router.push({
    name: 'realizar-treino',
    params: { id_tipo_treino_dia: treino.id_tipo_treino_dia },
  })
}

onMounted(async () => {
  try {
    dados.value = await getDadosTelaInicial()
    dadosCalendario.value = await getCalendarioAcademia()
  } catch (error) {
    console.error('Erro ao carregar tela inicial:', error)
  } finally {
    carregando.value = false
  }
})
</script>
