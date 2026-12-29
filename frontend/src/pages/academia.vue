<template>
  <q-page padding>
    <div class="text-h5 text-weight-bold text-green-10 q-mb-md">Meus treinos</div>

    <calendario v-model="dataSelecionada" class="q-mb-xl" />


    <div v-if="carregando" class="row justify-center q-pa-xl">
      <q-spinner color="green-8" size="48px" />
    </div>

    <div v-else class="column q-gutter-y-md">
      <q-card v-for="treino in treinos" :key="treino.id_tipo_treino_dia" flat bordered>
        <q-expansion-item group="treinos" hide-expand-icon header-class="text-green-10">
          <template #header>
            <q-item-section>
              <q-item-label class="text-subtitle1 text-weight-bold">
                {{ treino.nome_tipo_treino_dia }}<span v-if="treino.proximo_treino"> - Hoje</span>
              </q-item-label>
            </q-item-section>

            <q-item-section side>
              <q-btn unelevated color="green-8" label="Iniciar" @click.stop="iniciarTreino(treino)" @keyup.stop />
            </q-item-section>
          </template>

          <q-separator />

          <template v-for="(grupo, index) in treino.grupos" :key="grupo.nome">
            <q-separator v-if="index > 0" inset />

            <q-list dense class="q-py-sm">
              <q-item-label header class="text-green-9 text-weight-bold">
                {{ grupo.nome }}
              </q-item-label>

              <q-item v-for="exercicio in grupo.exercicios" :key="exercicio.id_treino_dia_exercicio">
                <q-item-section>{{ exercicio.nome_exercicio }}</q-item-section>
                <q-item-section side>
                  {{ exercicio.qtde_serie }} x {{ exercicio.qtde_repeticao }}
                </q-item-section>
              </q-item>
            </q-list>
          </template>
        </q-expansion-item>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getDadosTelaInicial } from '../../services/academiaTreinoDia/getDadosTelaInicial'
import calendario from '../components/calendario.vue'
import { TreinoDiaInterface } from "../interface/treinoDiaInterface"
import { useRouter } from 'vue-router'

const dataSelecionada = ref('')

const dados = ref<TreinoDiaInterface[]>([])
const carregando = ref(true)
const router = useRouter()

// Agrupa os exercícios de cada treino por grupo muscular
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
    params: { id_tipo_treino_dia: treino.id_tipo_treino_dia }
  })
}

onMounted(async () => {
  try {
    dados.value = await getDadosTelaInicial()
  } catch (error) {
    console.error('Erro ao carregar tela inicial:', error)
  } finally {
    carregando.value = false
  }
})
</script>
