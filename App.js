import { StatusBar } from 'expo-status-bar';
import {useState} from 'react'
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  const [ekaTeksti, setEkaTeksti] = useState("");
  const [tokaTeksti, setTokaTeksti] = useState("");
  const [tulos, setTulos] = useState(null);
  const plus = () => {
    const tulo = Number(ekaTeksti) + Number(tokaTeksti)
    setTulos(tulo);
  };

  const miinus = () => {
    const tulo = Number(ekaTeksti) - Number(tokaTeksti)
    setTulos(tulo);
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
    </View>

    
    <View style={{
      flex: 1, flexDirection: 'row', justifyContent: 'center',
      alignItems: 'flex-start'
    }}>
        <Button title="+" onPress={plus} />
        <View style={{ width: 20 }} /> 
        <Button title="-" onPress={miinus} />
      </View></>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
