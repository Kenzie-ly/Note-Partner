import { UseUndoRedo } from "@/hooks/useUndoRedo";
import { Feather, Octicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function DetailedCard() {
    const { id, title, body } = useLocalSearchParams<{ 
        id: string; 
        title?: string; 
        body?: string; 
    }>();

    const [titleText, setTitle] = useState<string>(title ?? "");
    // const [bodyText, setBodyText] = useState<string>("");
    const [aiResult, setAiResult] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    // 1. Add state to control when the bottom sheet is open or closed
    const [isLinkSheetOpen, setIsLinkSheetOpen] = useState(false);
    
    const bodyRef = useRef<TextInput>(null);

    const { 
        currentText: bodyText, 
        onChangeText: setBodyText, 
        undo, 
        redo, 
        canUndo, 
        canRedo 
    } = UseUndoRedo(body ?? "");

    const handleAnalyzeClick = async (userText:String) => {
        setIsLinkSheetOpen(true);
        setAiResult(""); 
        setIsLoading(true);

        if(userText.trim() === ""){
            setAiResult("Please enter some text for the AI to analyze.")
            setIsLoading(false)
            return;
        }

        const API_URL = "https://document-copilot-api.onrender.com/analyzeNote"; 

        try {
            const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json", // This prevents that 415 error!
            },
            body: JSON.stringify({text: userText})
            });

            const data = await response.json();

            if (response.ok) {
                setAiResult(data.message)
            } else {
                setAiResult(`Error: ${data.message}`)
            }
        } catch (error) {
            console.error("Network Error: ", error)
            setAiResult("Failed to connect to the AI server. Please try again.")
        }finally{
            setIsLoading(false)
        }
    };

    

    return (
        <KeyboardAvoidingView 
            style={styles.MainPanel} 
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView 
                keyboardShouldPersistTaps="handled" 
                contentContainerStyle={styles.scrollContainer} 
            > 
                <TextInput
                    placeholder="Title"
                    style={styles.titleInput}
                    value={titleText}
                    onChangeText={setTitle}
                />
                
                <TextInput
                    ref={bodyRef}
                    placeholder="Body text"
                    style={styles.bodyInput}
                    value={bodyText}
                    onChangeText={setBodyText}
                    multiline
                    scrollEnabled={false} 
                    textAlignVertical="top"
                    autoFocus
                />

                <View style={styles.iconRow}>
                    <Feather 
                        name="codesandbox" 
                        size={25} 
                        color="black" 
                        onPress={() => handleAnalyzeClick(bodyText)} 
                    />
                    <View style={{flexDirection:"row", gap:10, paddingHorizontal:10}}>
                        <TouchableOpacity 
                            onPress={undo} 
                            disabled={!canUndo} // Native way to completely disable the tap
                            activeOpacity={0.5} // Controls how faded it gets (0 is invisible, 1 is no change)
                            hitSlop={{ top: 15, bottom: 15, left: 10, right: 10 }}
                        >
                            <Octicons 
                                name="undo" 
                                size={25} 
                                // We still keep the color logic here so it turns gray when disabled!
                                color={canUndo ? "black" : "#D3D3D3"} 
                            />
                        </TouchableOpacity>

                        <TouchableOpacity 
                            onPress={redo} 
                            disabled={!canRedo} 
                            activeOpacity={0.5}
                            hitSlop={{ top: 15, bottom: 15, left: 10, right: 10 }}
                        >
                            <Octicons 
                                name="redo" 
                                size={25} 
                                color={canRedo ? "black" : "#D3D3D3"} 
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* 3. The Bottom Sheet Modal */}
            <Modal
                animationType="slide"
                transparent={true} // Allows us to see the dark overlay behind it
                visible={isLinkSheetOpen}
                onRequestClose={() => setIsLinkSheetOpen(false)} // Handles Android hardware back button
            >
                {/* The dark, semi-transparent background */}
                <View style={styles.modalOverlay}>
                    
                    {/* The actual white sheet that slides up */}
                    <View style={styles.bottomSheet}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>Analyze Link</Text>
                            <TouchableOpacity onPress={() => setIsLinkSheetOpen(false)}>
                                <Feather name="x" size={24} color="black" />
                            </TouchableOpacity>
                        </View>
                        
                        <ScrollView style={{ marginTop: 10 }}>
                            {isLoading ? (
                                <View style={{ alignItems: 'center', padding: 20 }}>
                                    <ActivityIndicator size="large" color="#0000ff" />
                                    <Text style={{ marginTop: 10, color: "gray" }}>Analyzing your text...</Text>
                                </View>
                            ) : (
                                <Text style={{ color: "black", fontSize: 16 }}>
                                    {aiResult || "No result generated yet."}
                                </Text>
                            )}
                        </ScrollView>
                    </View>

                </View>
            </Modal>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    MainPanel: {
        flex: 1,
        backgroundColor: "white",
    },
    scrollContainer: {
        flexGrow: 1,
        paddingTop: 10, 
    },
    titleInput: {
        paddingHorizontal: 15,
        fontSize: 25,
        fontWeight: "bold",
    },
    bodyInput: {
        paddingHorizontal: 15,
        flex: 1, 
        fontSize: 16,
        marginBottom: 5
    },
    iconRow:{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 5,
        paddingVertical: 10, // Added a little padding so icons don't hug the bottom
        borderTopColor:"rgba(0, 0, 0, 0.4)",
        borderTopWidth:1,
    },
    
    // --- New Modal Styles ---
    modalOverlay: {
        flex: 1,
        justifyContent: "flex-end", // Pushes the bottomSheet to the very bottom
        backgroundColor: "rgba(0, 0, 0, 0.4)", // Semi-transparent black
    },
    bottomSheet: {
        backgroundColor: "white",
        height: "55%", // Takes up half the screen like Instagram comments
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
    },
    sheetHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        paddingBottom: 10,
    },
    sheetTitle: {
        fontSize: 18,
        fontWeight: "bold",
    }
});