
import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, SafeAreaView, Image } from "react-native";
import database from "./assets/database.json";

export default function App() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [filterLinha, setFilterLinha] = useState("");
  const [filterEquip, setFilterEquip] = useState("");

  useEffect(() => {
    setResults(database);
  }, []);

  function search() {
    const txt = q.trim().toLowerCase();
    let items = database;
    if (txt.length > 0) {
      items = items.filter(it => (it.sintoma || "").toLowerCase().includes(txt) || (it.causa || "").toLowerCase().includes(txt) || (it.acao || "").toLowerCase().includes(txt) || (it.equipamento||"").toLowerCase().includes(txt));
    }
    if (filterLinha.trim() !== "") {
      items = items.filter(it => (it.linha||"").toLowerCase().includes(filterLinha.trim().toLowerCase()));
    }
    if (filterEquip.trim() !== "") {
      items = items.filter(it => (it.equipamento||"").toLowerCase().includes(filterEquip.trim().toLowerCase()));
    }
    setResults(items);
  }

  useEffect(() => { search(); }, [q, filterLinha, filterEquip]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image source={require('./assets/dhl_logo.png')} style={{width:220,height:60,resizeMode:'contain'}} />
        <Text style={styles.title}>Assistente de Manutenção</Text>
      </View>
      <View style={styles.searchRow}>
        <TextInput placeholder="Digite o sintoma, causa ou ação..." style={styles.input} value={q} onChangeText={setQ} />
      </View>
      <View style={styles.filtersRow}>
        <TextInput placeholder="Filtro: Linha" style={styles.filter} value={filterLinha} onChangeText={setFilterLinha} />
        <TextInput placeholder="Filtro: Equipamento" style={styles.filter} value={filterEquip} onChangeText={setFilterEquip} />
      </View>
      <View style={{padding:10}}>
        <Text style={{fontWeight:'bold'}}>Resultados ({results.length})</Text>
      </View>
      <FlatList
        data={results}
        keyExtractor={(item, idx) => String(idx)}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.sintoma}</Text>
            <Text style={styles.cardText}><Text style={{fontWeight:'700'}}>Causa: </Text>{item.causa}</Text>
            <Text style={styles.cardText}><Text style={{fontWeight:'700'}}>Ação: </Text>{item.acao}</Text>
            <Text style={styles.cardText}><Text style={{fontWeight:'700'}}>Equipamento: </Text>{item.equipamento}</Text>
            <Text style={styles.cardText}><Text style={{fontWeight:'700'}}>Linha: </Text>{item.linha}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#fff' },
  header: { backgroundColor:'#ffffff', padding:12, alignItems:'center' },
  title: { color:'#111', fontSize:18, fontWeight:'700', textAlign:'center' },
  searchRow: { padding:12 },
  input: { borderWidth:1, borderColor:'#ddd', padding:10, borderRadius:8 },
  filtersRow: { flexDirection:'row', gap:8, paddingHorizontal:12, paddingBottom:8 },
  filter: { flex:1, borderWidth:1, borderColor:'#ddd', padding:8, borderRadius:8, marginRight:6 },
  card: { backgroundColor:'#f8fafc', marginHorizontal:12, padding:12, borderRadius:8, marginBottom:10, borderWidth:1, borderColor:'#eee' },
  cardTitle: { fontWeight:'700', marginBottom:6 },
  cardText: { marginBottom:4 }
});
