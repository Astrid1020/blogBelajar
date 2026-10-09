// src/composables/useSearch.js
import { ref, computed, watch } from 'vue'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase'

export function useSearch() {
  const isOpen = ref(false) // PASTIKAN FALSE DI AWAL
  const query = ref('')
  const allMateri = ref([])
  const isLoading = ref(false)
  const selectedIndex = ref(0)
  const isDataLoaded = ref(false)

  const fetchAllMateri = async () => {
    if (isDataLoaded.value) return
    
    isLoading.value = true
    try {
      // Failsafe: Paksa berhenti loading setelah 5 detik jika Firestore macet
      const timeout = setTimeout(() => {
        if (isLoading.value) {
          console.warn('Firestore timeout, menggunakan cache.')
          isLoading.value = false
        }
      }, 5000)

      const snapshot = await getDocs(collection(db, 'materi'))
      clearTimeout(timeout)
      
      allMateri.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      isDataLoaded.value = true
      localStorage.setItem('materiCache', JSON.stringify(allMateri.value))
      
    } catch (error) {
      console.error('Error fetching materi:', error)
      // Fallback ke cache jika error
      const cached = localStorage.getItem('materiCache')
      if (cached) {
        allMateri.value = JSON.parse(cached)
      }
      isDataLoaded.value = true // Tetap tandai loaded agar tidak loop
    } finally {
      isLoading.value = false // PASTIKAN SELALU FALSE DI AKHIR
    }
  }

  const loadFromCache = () => {
    const cached = localStorage.getItem('materiCache')
    if (cached) {
      allMateri.value = JSON.parse(cached)
      isDataLoaded.value = true
    }
  }

  const filteredResults = computed(() => {
    if (!query.value.trim()) return []
    const search = query.value.toLowerCase().trim()
    
    return allMateri.value
      .filter(item => {
        const judul = (item.judul || '').toLowerCase()
        const kategori = (item.kategori || '').toLowerCase()
        const deskripsi = (item.deskripsi || '').toLowerCase()
        return judul.includes(search) || kategori.includes(search) || deskripsi.includes(search)
      })
      .map(item => ({
        ...item,
        matchField: getMatchField(item.judul, item.kategori, item.deskripsi, search)
      }))
  })

  const getMatchField = (judul, kategori, deskripsi, search) => {
    if (judul.toLowerCase().includes(search)) return 'judul'
    if (kategori.toLowerCase().includes(search)) return 'kategori'
    return 'deskripsi'
  }

  const highlightText = (text, search) => {
    if (!search || !text) return text
    const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return text.replace(regex, '<mark class="search-highlight">$1</mark>')
  }

  const open = async () => {
    isOpen.value = true
    query.value = ''
    selectedIndex.value = 0
    
    if (!isDataLoaded.value) {
      loadFromCache()
      await fetchAllMateri()
    }
  }

  const close = () => {
    isOpen.value = false
    query.value = ''
    selectedIndex.value = 0
  }

  const navigateUp = () => {
    if (selectedIndex.value > 0) selectedIndex.value--
    else selectedIndex.value = filteredResults.value.length - 1
  }

  const navigateDown = () => {
    if (selectedIndex.value < filteredResults.value.length - 1) selectedIndex.value++
    else selectedIndex.value = 0
  }

  const selectCurrent = () => {
    return filteredResults.value[selectedIndex.value] || null
  }

  watch(query, () => { selectedIndex.value = 0 })

  return {
    isOpen, query, isLoading, selectedIndex, filteredResults,
    open, close, navigateUp, navigateDown, selectCurrent, highlightText, fetchAllMateri
  }
}