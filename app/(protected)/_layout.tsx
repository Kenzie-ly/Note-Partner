import CustomHeader from '@/components/customHeader'
import { useAuth } from '@clerk/expo'
import { AntDesign, Entypo, MaterialIcons } from '@expo/vector-icons'
import { Redirect, Stack, router } from 'expo-router'
import { View } from 'react-native'

export default function AppLayout() {
  const { isSignedIn, isLoaded } = useAuth()

  if (!isLoaded) return null
  if (!isSignedIn) return <Redirect href={'/signIn'} />

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{
        headerTitle:'', 
        headerShown: true, 
        header: () => <CustomHeader/>
       }} />
      <Stack.Screen
        name="card/[id]"
        options={{
            headerTitle: '',
            headerStyle: { backgroundColor: '#000000' },
            headerTintColor: 'white',  // 👈 add this, it also colours the back button
            headerLeft: () => (
                <AntDesign name="close" size={24} color="white" onPress={() => router.back()} />
            ),
            headerRight: () => (
                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <MaterialIcons name="sort" size={27} color="white" />
                    <Entypo name="dots-three-horizontal" size={24} color="white" />
                </View>
            ),
            animation: "slide_from_bottom",
            headerShown:true
        }}
      />
    </Stack>
  )
}