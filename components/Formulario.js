import React, { useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import axios from 'axios';

const Campos = () => {
    const [nome, setNome] = useState('');
    const [resultNome, setResult] = useState('');
    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState({});
    const [erroCep, setErroCep] = useState('');

    const handleBuscar = async () => {
        try {
            const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
            if (response.data.erro) {
                setEndereco({});
                setErroCep("CEP não encontrado");
            } else {
                setEndereco(response.data);
                setErroCep('');
            }
        } catch (error) {
            setEndereco({});
            setErroCep("Erro ao buscar o CEP");
        }
    };

    return (
        <View style={folha.container}>
            <Text style={folha.titulo}>Formulário de Consulta</Text>
            <View style={folha.card}>
                <Text style={folha.label}>Nome:</Text>
                <TextInput
                    style={folha.input}
                    value={nome}
                    onChangeText={setNome}
                    placeholder="Digite seu nome"
                    placeholderTextColor="#aaa"
                />
                <Text style={folha.label}>CEP:</Text>
                <TextInput
                    style={folha.input}
                    value={cep}
                    onChangeText={setCep}
                    placeholder="Digite o CEP"
                    keyboardType="numeric"
                    placeholderTextColor="#aaa"
                    maxLength={8}
                />
                {erroCep ? <Text style={folha.erro}>{erroCep}</Text> : null}
                <Pressable
                    onPress={() => {
                        setResult(nome === "" ? "Nenhum nome digitado" : nome);
                        handleBuscar();
                    }}
                    style={({ pressed }) => [
                        folha.bt,
                        pressed && folha.btPress
                    ]}
                >
                    <Text style={folha.btText}>Enviar</Text>
                </Pressable>
                <View style={folha.enderecoBox}>
                    <Text style={folha.enderecoLabel}>Nome: <Text style={folha.endereco}>{resultNome || '-'}</Text></Text>
                    <Text style={folha.enderecoLabel}>Endereço: <Text style={folha.endereco}>{endereco.logradouro || '-'}</Text></Text>
                    <Text style={folha.enderecoLabel}>Bairro: <Text style={folha.endereco}>{endereco.bairro || '-'}</Text></Text>
                    <Text style={folha.enderecoLabel}>Cidade: <Text style={folha.endereco}>{endereco.localidade || '-'}</Text></Text>
                    <Text style={folha.enderecoLabel}>UF: <Text style={folha.endereco}>{endereco.uf || '-'}</Text></Text>
                </View>
            </View>
        </View>
    );
};

export default Campos;

const folha = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eaf6f6',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#05445e',
        marginBottom: 20,
        letterSpacing: 1,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        width: 320,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    label: {
        fontSize: 18,
        color: '#189ab4',
        marginBottom: 6,
        marginTop: 12,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: "#189ab4",
        backgroundColor: "#f7f7f7",
        width: '100%',
        height: 40,
        marginBottom: 8,
        paddingHorizontal: 10,
        borderRadius: 8,
        fontSize: 16,
        color: '#05445e',
    },
    bt: {
        backgroundColor: "#189ab4",
        width: '100%',
        alignItems: 'center',
        padding: 12,
        marginTop: 16,
        borderRadius: 8,
        shadowColor: '#189ab4',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    btPress: {
        backgroundColor: "#05445e",
    },
    btText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    resultado: {
        fontSize: 18,
        color: '#05445e',
        marginTop: 16,
        marginBottom: 8,
        textAlign: 'center',
    },
    enderecoBox: {
        marginTop: 10,
        backgroundColor: '#e7f6f2',
        borderRadius: 8,
        padding: 10,
    },
    enderecoLabel: {
        fontSize: 16,
        color: '#189ab4',
        fontWeight: 'bold',
    },
    endereco: {
        fontWeight: 'normal',
        color: '#05445e',
    },
    erro: {
        color: '#d7263d',
        fontSize: 15,
        marginBottom: 8,
        textAlign: 'center',
    },
});