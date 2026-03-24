import { useAuth } from '@clerk/expo'
import { Redirect, Stack } from 'expo-router'

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth()

  if (!isLoaded) {
    return null
  }

  if (isSignedIn) {
    return <Redirect href={"/"} />
  }

  return (
    <Stack>
      <Stack.Screen name="SignIn" options={{ title: 'Sign In' }} />
      <Stack.Screen name="SignUp" options={{ title: 'Sign Up' }} />
    </Stack>
  )
}