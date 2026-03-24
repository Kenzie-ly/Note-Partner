// const data = [
//     { id: 1, text: "Algorithm (Merge sort & Quick Sort)" },
//     { id: 2, text: "Python vs C++" },
//     { id: 3, text: "Read Smth Carefully One by One" },
//     { id: 4, text: "Contrary to popular belief" },
//     { id: 5, text: "" },
//     { id: 6, text: "Contrary" },
// ]

import Card from "@/components/card";
import { createClerkSupabaseClient } from "@/lib/supabase"; // 👈 Import the new function
import { Tables } from "@/types/database.types";
import { useAuth } from "@clerk/expo"; // 👈 Import useAuth directly here
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";

type Note = {
  id: string,
  created_at: string,
  title:string,
  body:string,
  user_id:string
}

export default function ScratchPage(){
    const [note, setNote] = useState<Tables<"notes">[]>([]);
    const [isLoading, setIsLoading] = useState(true); 
    
    // 1. Grab everything we need from Clerk right here
    const { isLoaded, isSignedIn, getToken } = useAuth(); 

    useEffect(() => {
        if (isLoaded && isSignedIn) {
            fetchNote();
        } else if (isLoaded && !isSignedIn) {
            setIsLoading(false);
        }
    }, [isLoaded, isSignedIn]);

    const fetchNote = async () => {
      setIsLoading(true);
      console.log("-----------------------------------------");
      console.log("📍 1. Asking Clerk for token safely inside React...");

      let token: string | null = null;

      try {
          token = await getToken({ template: 'supabase' });
          console.log("📍 2. Token received:", token ? "YES" : "NO");
      } catch (err: any) {
          console.warn("🔍 Full error dump:", JSON.stringify(err, null, 2));
          console.warn("🔍 Message:", err?.message);
          console.warn("🔍 ClerkError:", err?.clerkError);
          console.warn("🔍 Errors array:", JSON.stringify(err?.errors, null, 2));
          const isOffline =
              err?.message?.includes('offline') ||
              err?.message?.includes('Network request failed');

          if (isOffline) {
              console.warn("⚠️ Device is offline — skipping fetch.");
              setIsLoading(false);
              return; // Bail out gracefully, don't crash
          }

          console.error("💥 Unexpected token error:", err);
          setIsLoading(false);
          return;
      }

      try {
          const supabase = createClerkSupabaseClient(token);

          console.log("📍 3. Attempting to contact Supabase...");
          const { data, error } = await supabase.from("notes").select("*");

          if (error) {
              console.error("🚨 SUPABASE API ERROR:", error);
          } else {
              console.log("✅ SUCCESS! Fetched notes count:", data?.length);
              setNote(data || []);
          }
      } catch (err: any) {
          console.error("💥 SUPABASE CRASH:", err);
      } finally {
          setIsLoading(false);
          console.log("-----------------------------------------");
      }
  };

    // ... (Keep all your existing rendering and style logic exactly the same below this line)


    const leftColumnData = note.filter((_,index) => index % 2 === 0);
    const rightColumnData = note.filter((_,index) => index % 2 !== 0);

    // Using the standard react-native hook for simplicity
    const theme = useColorScheme();
    const isDark = theme === 'dark';

    // Define the dynamic background color here
    const backgroundStyle = {
      backgroundColor: isDark ? '#000000' : '#F4F5F7'
    };

    const headerFontColor = {
      color: isDark? '#f58680' : '#453737ff'
    };

    if(isLoading){
        return <ActivityIndicator/>
    }

    return (
        // FIXED: Applied 'styles.safeArea' here so the Android padding works
        <View style={[styles.safeArea, backgroundStyle]}>
            {/* Added a View for the main container styles */}
            <View style={[styles.container,backgroundStyle]}>
                <Text style={[styles.headerTitle, headerFontColor]}>Scratch</Text>
                
                <ScrollView contentContainerStyle={styles.scrollContent}>
                  <View style={styles.gridContainer}>
                    {/* LEFT COLUMN */}
                    <View style={styles.column}>
                        {leftColumnData.map((item) => (
                            // 'key' stays here for React, but we don't pass it into the component
                            <Card key={item.id} note={item as Note}/>
                        ))}
                    </View>

                    {/* RIGHT COLUMN */}
                    <View style={styles.column}>
                        {rightColumnData.map((item) => (
                            <Card key={item.id} note={item as Note}/>
                        ))}
                    </View>
                  </View>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    marginTop:5
  },
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 8,
  },
  headerTitle: {
    fontSize: 35,
    fontWeight: 'bold', 
    marginBottom: 20,
    fontFamily: Platform.OS === 'ios' ? 'Chalkboard SE' : 'sans-serif-medium', 
  },
  scrollContent: {
    paddingBottom: 50,
  },
  gridContainer: {
    flexDirection: 'row', 
    justifyContent: 'space-between',
  },
  column: {
    flex: 1, 
    flexDirection: 'column',
    marginHorizontal: 6, 
  },
});