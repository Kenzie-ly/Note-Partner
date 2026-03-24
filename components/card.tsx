import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, useColorScheme } from "react-native";

type Note = {
  id: string,
  created_at: string,
  title:string,
  body:string,
  user_id:string
}


interface CardProps {
  note: Note;
}
  
export default function Card(props:CardProps) {    
    const theme = useColorScheme();
    const isDark = theme === 'dark';
    const noteId = props.note.id;
    const noteTitle = props.note.title;

    const fontcolor = {
      color: isDark? '#f58680' : '#1E293B'
    };

    const CardColor = {
      backgroundColor: isDark? '#121212' : '#ffffffff',
      borderColor:isDark ? '#ffffff83' :  '#ffffffff'
    };

    return(
        <Link 
        href={{
          pathname:`/card/[id]`,
          params:{
            id: props.note.id,
            title: props.note.title,
            body: props.note.body
          }
          }} 
        style={[styles.card,CardColor]} >
            <Text style={[styles.cardText,fontcolor]}>{noteTitle}</Text>   
        </Link>
    )
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderRadius: 20,
    marginBottom: 10,
    paddingVertical: 25,  
    paddingHorizontal: 5, 
    minHeight: 100,
    justifyContent: 'center',
    alignItems: 'center',
    elevation:3
  },
  cardText: {
    fontSize: 23,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 28, // Increased slightly for better readability
  },
});