import { StatusBar } from 'expo-status-bar';
import {useState} from 'react'
import { StyleSheet, Text, View, Button, TextInput, FlatList } from 'react-native';

export default function App() {
  const [lasku, setLasku] = useState("");
  const [laskut, setLaskut] = useState([]);
  const [ekaTeksti, setEkaTeksti] = useState("");
  const [tokaTeksti, setTokaTeksti] = useState("");
  const [tulos, setTulos] = useState(null);
  const tekstiPlus = `${ekaTeksti} + ${tokaTeksti} = ${Number(tokaTeksti)+Number(ekaTeksti)}`;
  const tekstiMiinus = `${ekaTeksti} - ${tokaTeksti} = ${Number(tokaTeksti)-Number(ekaTeksti)}`
  const plus = () => {
    const tulo = Number(ekaTeksti) + Number(tokaTeksti)
    setTulos(tulo);
    setLaskut([...laskut, { key: tekstiPlus }]);
  setLasku("");
  };

  const miinus = () => {
    const tulo = Number(ekaTeksti) - Number(tokaTeksti)
    setTulos(tulo);
    setLaskut([...laskut, { key: tekstiMiinus }]);
  setLasku((""));
  }
  return (
    <><View style={styles.container}>
      <Text>Result: {tulos} </Text>
      <StatusBar style="auto" />
      <TextInput
         style={{
          width: 250,
          height: 40,
          borderWidth: 1
        }}
        placeholder=""
        value={ekaTeksti}
        onChangeText={setEkaTeksti}
        keyboardType="numeric"   
      />
      <TextInput
       style={{
          width: 250,
          height: 40,
          borderWidth: 1
        }}
        placeholder=""
        value={tokaTeksti}
        onChangeText={setTokaTeksti}
        keyboardType="numeric"   
      />

    
    <View style={{
    flexDirection: 'row',
      alignItems: 'flex-start'
    }}>
        <Button title="+" onPress={plus} />
        <View style={{ width: 20 }} /> 
        <Button title="-" onPress={miinus} />
     </View>  
       <FlatList 
    style={{ flex: 1, width: '100%' }}
    data={laskut} 
    renderItem={({item}) => <Text>{item.key}</Text>} />
      </View></>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
     paddingTop: 120, 
    justifyContent: 'center',
  },
});
