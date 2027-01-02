
import { NativeTabs } from 'expo-router/native-tabs';

export default function TabLayout() {
    return (
        <NativeTabs labelVisibilityMode="labeled">
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="search">
                <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
            </NativeTabs.Trigger>


            <NativeTabs.Trigger name="saved">
                <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="heart.fill" md="favorite" />
            </NativeTabs.Trigger>


            <NativeTabs.Trigger name="profile">
                <NativeTabs.Trigger.Icon sf="person.fill" md="settings" />
                <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
