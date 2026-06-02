
import React, { useState } from 'react';
import {  Text, TouchableOpacity, View ,FlatList, Image,ScrollView} from 'react-native';

import { gStyle  } from '../../styles/mainStyle';
import {hStyle} from '../../styles/styleHead';
import {useNavigation} from '@react-navigation/native';



export default function Main() {
  
  const navigation = useNavigation();

  const [bestrec, setrec]= useState([
    {name:'Блины', key:'1', uri:require('../img/blin.jpg')},
    {name:'Стейк',key:'2', uri:require('../img/blin.jpg')},
    {name:'Синнабоны',key:'3',uri:require('../img/blin.jpg')},
    {name:'Чуду',key:'4',uri:require('../img/blin.jpg')},
    {name:'Хычины',key:'5',uri:require('../img/blin.jpg')},
    {name:'уха',key:'6',uri:require('../img/blin.jpg')},
    {name:'Хинкал',key:'7',uri:require('../img/blin.jpg')},
  ]);

 const [interesting, setinteresting]= useState([
    {name:'Окрошка на пиве', key:'1', uri:require('../img/blin.jpg'), description:'описание'},
    {name:'Че по кайфу',key:'2', uri:require('../img/blin.jpg'), description:'описание'},
    {name:'Че по кайфу',key:'3',uri:require('../img/blin.jpg'), description:'описание'},
    {name:'Че по кайфу',key:'4',uri:require('../img/blin.jpg'), description:'описание'},
    {name:'Че по кайфу',key:'5',uri:require('../img/blin.jpg'), description:'описание'},
    {name:'Че по кайфу',key:'6',uri:require('../img/blin.jpg'), description:'описание'},
    {name:'Че по кайфу',key:'7',uri:require('../img/blin.jpg'), description:'описание'},
  ]);

 const categories = [
    { id: '1', name: 'a', imageUrl:require('../img/blin.jpg') },
    { id: '2', name: 'Свинота', imageUrl: require('../img/blin.jpg') }, 
    { id: '3', name: 'Лев', imageUrl: require('../img/blin.jpg') }, 
    { id: '4', name: 'Рыба', imageUrl: require('../img/blin.jpg') }, 
    { id: '5', name: 'Закуски', imageUrl: require('../img/blin.jpg') }, 
    { id: '6', name: 'Десерты', imageUrl: require('../img/blin.jpg') }, 
    { id: '7', name: 'Десерты', imageUrl: require('../img/blin.jpg') },
    { id: '8', name: 'Десерты', imageUrl: require('../img/blin.jpg') },
    { id: '9', name: 'a', imageUrl: require('../img/blin.jpg') },
  ];

  const firstRowCategories = categories.slice(0, 5);  // Первые 5 категорий
  const secondRowCategories = categories.slice(5);   // Остальные категории
  
const renderCategory = (item) => (
    <TouchableOpacity onPress={()=>navigation.navigate('asdasd',item)}  style={gStyle.buttonBestRecept} key={item.id} >
      <Image source={item.imageUrl} style={gStyle.imgCategory} />
      <Text style={gStyle.imgTextBestRecept}>{item.name}</Text>
    </TouchableOpacity>
  );


  

  
  return (
    <View>
         <ScrollView showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} >

       <View style={hStyle.main}>
                <View style={hStyle.container_logo}>
                  <Text style={hStyle.logoText}>ProjectX</Text>
                  <Text style={hStyle.logoTextBottom}>Ваш кулинарный справочник{'\n'}</Text>
                  
                </View>
             
            </View>

      <View style={gStyle.main}>
      <View style={gStyle.container}>
      <Text style={gStyle.text}>Лучшие рецепты</Text>
       <FlatList horizontal={true} showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={gStyle.FlatListStyle} data={bestrec} renderItem={({item}) =>(
        <TouchableOpacity onPress={()=>navigation.navigate('asdasd',item)}>
          <View style={gStyle.buttonBestRecept}>
          <Image 
       source={item.uri}
      style={gStyle.imgBestRecept}
      resizeMode="cover"
    />
       <Text style={gStyle.imgTextBestRecept}>{item.name}</Text>
       </View>
       </TouchableOpacity>
       )}/>
      </View>
    </View>
  


       <View style={[gStyle.main, gStyle.maincategory]}>
    <View style={gStyle.container}>
      <Text style={gStyle.text}>Категории</Text>
      <ScrollView style={{marginBottom:'10'}} horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={gStyle.rowContainer}>
      {firstRowCategories.map(item => renderCategory(item))}
    </ScrollView> 
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={gStyle.rowContainer}>
      {secondRowCategories.map(item => renderCategory(item))}
    </ScrollView>
    </View>
    </View>




<View style={gStyle.main}>
      <View style={gStyle.container}>
      <Text style={gStyle.text}>Рецепты</Text>
       <FlatList horizontal={true} showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={gStyle.FlatListStyle} data={bestrec} renderItem={({item}) =>(
        <TouchableOpacity onPress={()=>navigation.navigate('asdasd',item)}>
          <View style={gStyle.buttonRecept}>
          <Image 
       source={item.uri}
      style={gStyle.imgRecept}
      resizeMode="cover"
    />
       <Text style={gStyle.imgTextRecept}>{item.name}</Text>
       </View>
       </TouchableOpacity>
       )}/>
      </View>
    </View>







      <View style={gStyle.containertitleInterest}>
      <Text style={gStyle.titleInterest}>Самое интересное</Text>
      </View>
      <FlatList horizontal={false}  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} data={interesting} renderItem={({item}) =>(
       
          <View style={gStyle.containerInterest}>
             <TouchableOpacity onPress={()=>navigation.navigate('asdasd')}>
      <View style={gStyle.cardInterest}>
        <Image
          source={item.uri} 
          style={gStyle.imageInterest}
        />
        <View style={gStyle.contentInterest}>
          <Text style={gStyle.recipeNameInterest}>{item.name}</Text>
          <Text style={gStyle.descriptionInterest}>
            {item.description}
          </Text>
        </View>
      </View>
       </TouchableOpacity>
        </View>
       )}/>

  
      </ScrollView>
       </View>       
  );
  
};

