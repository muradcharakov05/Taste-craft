import { StyleSheet } from "react-native";

export const gStyle = StyleSheet.create({

 main:{
   alignItems: 'center', 
   justifyContent: 'center', 
   backgroundColor:'#272121',
   position:'relative',
   height:150
   
  },

  maincategory:{
    height:230
  },    

  text:{
    color:'#FFD700',
    fontSize:18,
    width:160,
    paddingBottom:5,
    borderBottomWidth:1,
    borderStyle:'solid',
    borderColor:'#FFD700',
    marginBottom:7,
     fontFamily:'OswaldLight'

  },

   rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    //marginBottom: 10, // Отступ между строками
  },

  container:{
     justifyContent: 'center', 
    width:400,
  },
 
  imgBestRecept:{
    //backgroundColor:'blue',
     borderRadius: 10,
      resizeMode: 'cover',
      width:80,
      height:80
   
  },
  imgTextBestRecept:{
    position:'absolute',
    color:'#fff',
    fontFamily:'InterMedium',
   
  },
  buttonBestRecept:{
    justifyContent: 'center', //  Выравнивание по вертикали
    alignItems: 'center', // Выравнивание по горизонтали
    marginRight:11,
    borderWidth:1,
    borderRadius:10,
    borderStyle:'solid',
    borderColor:'#FFD700',
    
  },

    imgCategory:{
    //backgroundColor:'blue',
     borderRadius: 10,
      resizeMode: 'cover',
      width:130,
      height:80
   
  },

   imgRecept:{
    //backgroundColor:'blue',
     borderTopLeftRadius :10,
     borderTopRightRadius :10,
      resizeMode: 'cover',
      width:80,
      height:80
   
  },
    imgTextRecept:{
    position:'relative',
    color:'#000',
     fontFamily:'InterMedium',
   
  },

   buttonRecept:{
    justifyContent: 'center', //  Выравнивание по вертикали
    alignItems: 'center', // Выравнивание по горизонтали
    marginRight:11,
    backgroundColor:'#FFD700',
     borderWidth:1,
    borderRadius:10,
    borderStyle:'solid',
    borderColor:'#FFD700',
  },

containertitleInterest:{
  height:90,  
   backgroundColor: '#1e1e1e', // Темный фон
   paddingLeft:20,
   paddingTop:20,
   paddingBottom:0
   
},

  containerInterest: {
    height:370,
    backgroundColor: '#1e1e1e', // Темный фон
    padding: 20,
    paddingTop:0
  },
  titleInterest: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffda61', // Желтый цвет текста
    marginBottom: 20,
    paddingTop:5
   
  },
  cardInterest: {
    backgroundColor: '#333', // Более темный серый фон для карточки
    borderRadius: 15,
    overflow: 'hidden', // Обрезаем контент, выходящий за границы
    marginBottom: 20, // Отступ между карточками
  },
  imageInterest: {
    width: '100%',
    height: 200, // Регулируйте высоту изображения
    resizeMode: 'cover', // Заполняет контейнер, обрезая, если необходимо
  },
  contentInterest: {
    paddingTop:5,
    paddingLeft:5,
    paddingRight:5,
    backgroundColor: '#ffda61', // Желтый фон для контента
    height:130
  },
  recipeNameInterest: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000', // Черный цвет текста
    marginBottom: 5,
  },
  descriptionInterest: {
    fontSize: 14,
    color: '#000', // Черный цвет текста
  },
})