import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",

    backgroundColor: "#f2f2f2",
  },

 themeButton: {
  padding: 10,
  backgroundColor: "#6200ee",
  borderRadius: 8,
  marginTop: 40,
  alignSelf: "center",
},

  header: {
    paddingTop: 20,
    paddingBottom: 20,
    display: "flex",
    padding: 25,
  },

  logo: {
    width: 60,
    height: 60,
    marginBottom: 10,
    display: "flex"
  
  },

  headerTitle: {
    color: "#000000",
    fontSize: 20,
    fontWeight: "bold",
  },

  /* MENU */
  menu: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#3700b3",
    paddingVertical: 10,
  },

  menuItem: {
    color: "#fff",
    fontWeight: "bold",
  },

  /* CONTEÚDO */
  content: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    display: "flex",
    
  },

  /* CARD */
  card: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3, // sombra Android
    justifyContent: "space-between",
    alignItems: "center",
    width: 170,
    height: 100

  },

  cardTitle1: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#01b7ff",

  },


  /* BOTÃO */
  button1: {
    backgroundColor: "#01b7ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },

  button2: {
    backgroundColor: "#d6d6d6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  
  button3: {
    backgroundColor: "#6200ee",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText1: {
    color: "#fff",
    fontWeight: "bold",
  },

  buttonText2: {
    color: "#000000",
    fontWeight: "bold",
  },

  buttonText3: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  cards: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },

  logoti: {

    
  
  }
});

