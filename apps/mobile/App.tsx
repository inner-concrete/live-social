import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

type Tab = 'home' | 'live' | 'profile';

type LiveRoom = {
  id: string;
  title: string;
  viewerCount: number;
  status: 'live';
};

const API_URL = 'http://localhost:3000';

export default function App(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedRoom, setSelectedRoom] = useState<LiveRoom | null>(null);

  const handleTabSelect = (tab: Tab): void => {
    setActiveTab(tab);
    setSelectedRoom(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {activeTab === 'home' && <HomeScreen />}
      {activeTab === 'live' && (selectedRoom ? (
        <RoomDetailScreen room={selectedRoom} onBack={() => setSelectedRoom(null)} />
      ) : (
        <RoomsScreen onSelectRoom={setSelectedRoom} />
      ))}
      {activeTab === 'profile' && <EmptyScreen title="Your profile" body="Your profile space is coming next." />}
      <TabBar activeTab={activeTab} onSelect={handleTabSelect} />
    </SafeAreaView>
  );
}

function HomeScreen(): React.JSX.Element {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>LIVE SOCIAL</Text>
          <Text style={styles.title}>Find your live.</Text>
        </View>
        <View style={styles.statusDot} />
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.heroKicker}>FOUNDATION READY</Text>
        <Text style={styles.heroTitle}>Your next conversation is already live.</Text>
        <Text style={styles.heroBody}>
          A calm starting point for live rooms, new connections and shared moments.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Coming next</Text>
      <View style={styles.featureGrid}>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>◉</Text>
          <Text style={styles.featureTitle}>Live rooms</Text>
          <Text style={styles.featureBody}>Discover conversations in real time.</Text>
        </View>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>✦</Text>
          <Text style={styles.featureTitle}>Your people</Text>
          <Text style={styles.featureBody}>Build a social space that feels like yours.</Text>
        </View>
      </View>
    </View>
  );
}

function EmptyScreen({ title, body }: { title: string; body: string }): React.JSX.Element {
  return (
    <View style={styles.emptyScreen}>
      <Text style={styles.eyebrow}>LIVE SOCIAL</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
      <Text style={styles.emptyHint}>This foundation is ready for the next feature.</Text>
    </View>
  );
}

function RoomsScreen({ onSelectRoom }: { onSelectRoom: (room: LiveRoom) => void }): React.JSX.Element {
  const [rooms, setRooms] = useState<LiveRoom[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let isMounted = true;

    fetch(`${API_URL}/rooms`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Rooms request failed with ${response.status}`);
        }
        return response.json() as Promise<LiveRoom[]>;
      })
      .then((nextRooms) => {
        if (isMounted) {
          setRooms(nextRooms);
          setState('ready');
        }
      })
      .catch(() => {
        if (isMounted) {
          setState('error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <View style={styles.screen}>
      <View style={styles.roomsHeader}>
        <View>
          <Text style={styles.eyebrow}>LIVE NOW</Text>
          <Text style={styles.emptyTitle}>Live rooms</Text>
        </View>
        <View style={styles.liveBadge}>
          <View style={styles.smallStatusDot} />
          <Text style={styles.liveBadgeText}>{rooms.length} rooms</Text>
        </View>
      </View>

      {state === 'loading' && <Text style={styles.emptyBody}>Loading live rooms…</Text>}
      {state === 'error' && (
        <View style={styles.messageCard}>
          <Text style={styles.featureTitle}>API nicht erreichbar</Text>
          <Text style={styles.featureBody}>Starte die NestJS-API mit `pnpm --filter @live-social/api start:dev`.</Text>
        </View>
      )}
      {state === 'ready' && rooms.map((room) => (
        <RoomCard key={room.id} room={room} onPress={() => onSelectRoom(room)} />
      ))}
    </View>
  );
}

function RoomCard({ room, onPress }: { room: LiveRoom; onPress: () => void }): React.JSX.Element {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.roomCard}>
      <View style={styles.roomThumbnail}>
        <Text style={styles.roomThumbnailText}>LIVE</Text>
      </View>
      <View style={styles.roomDetails}>
        <Text style={styles.roomTitle}>{room.title}</Text>
        <Text style={styles.roomMeta}>{room.viewerCount} Zuschauer · gerade eben</Text>
      </View>
      <View style={styles.roomLiveDot} />
    </Pressable>
  );
}

function RoomDetailScreen({ room, onBack }: { room: LiveRoom; onBack: () => void }): React.JSX.Element {
  const [isJoined, setIsJoined] = useState(false);

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>‹  Alle Räume</Text>
      </Pressable>
      <View style={styles.detailHero}>
        <Text style={styles.roomThumbnailText}>LIVE</Text>
      </View>
      <Text style={styles.eyebrow}>LIVE ROOM</Text>
      <Text style={styles.detailTitle}>{room.title}</Text>
      <Text style={styles.detailMeta}>{room.viewerCount} Zuschauer sind gerade dabei.</Text>
      <View style={styles.detailDivider} />
      <Text style={styles.detailDescription}>
        Ein ruhiger Raum für echte Gespräche. Die Audio- und Videoebene kommt im nächsten Schritt.
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: isJoined }}
        onPress={() => setIsJoined((current) => !current)}
        style={[styles.joinButton, isJoined && styles.joinedButton]}
      >
        <Text style={styles.joinButtonText}>{isJoined ? 'Beigetreten' : 'Raum beitreten'}</Text>
      </Pressable>
    </View>
  );
}

function TabBar({ activeTab, onSelect }: { activeTab: Tab; onSelect: (tab: Tab) => void }): React.JSX.Element {
  const tabs: Array<{ key: Tab; label: string; icon: string }> = [
    { key: 'home', label: 'Home', icon: '⌂' },
    { key: 'live', label: 'Live', icon: '◉' },
    { key: 'profile', label: 'Profil', icon: '○' },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            key={tab.key}
            onPress={() => onSelect(tab.key)}
            style={[styles.tab, isActive && styles.activeTab]}
          >
            <Text style={[styles.tabIcon, isActive && styles.activeTabText]}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, isActive && styles.activeTabText]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0d0d12',
    flex: 1,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  eyebrow: {
    color: '#a6a2b8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: '#f7f4ff',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1,
  },
  statusDot: {
    backgroundColor: '#8ef0b1',
    borderRadius: 7,
    height: 14,
    width: 14,
  },
  heroCard: {
    backgroundColor: '#6c4df6',
    borderRadius: 28,
    minHeight: 260,
    padding: 28,
  },
  heroKicker: {
    color: '#dcd5ff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    lineHeight: 38,
    marginTop: 42,
  },
  heroBody: {
    color: '#e9e5ff',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 16,
    maxWidth: 300,
  },
  sectionTitle: {
    color: '#f7f4ff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14,
    marginTop: 30,
  },
  featureGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  featureCard: {
    backgroundColor: '#1a1922',
    borderColor: '#292735',
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    minHeight: 150,
    padding: 16,
  },
  featureIcon: {
    color: '#b8aaff',
    fontSize: 22,
    marginBottom: 18,
  },
  featureTitle: {
    color: '#f7f4ff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  featureBody: {
    color: '#a6a2b8',
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 18,
  },
  footerText: {
    color: '#6f6b7d',
    fontSize: 12,
  },
  emptyScreen: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 32,
  },
  emptyTitle: {
    color: '#f7f4ff',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 12,
  },
  emptyBody: {
    color: '#c0bccd',
    fontSize: 16,
    marginTop: 12,
    textAlign: 'center',
  },
  emptyHint: {
    color: '#6f6b7d',
    fontSize: 13,
    marginTop: 24,
    textAlign: 'center',
  },
  roomsHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  liveBadge: {
    alignItems: 'center',
    backgroundColor: '#1a1922',
    borderColor: '#292735',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  liveBadgeText: {
    color: '#c0bccd',
    fontSize: 12,
    fontWeight: '600',
  },
  smallStatusDot: {
    backgroundColor: '#8ef0b1',
    borderRadius: 4,
    height: 8,
    width: 8,
  },
  roomCard: {
    alignItems: 'center',
    backgroundColor: '#1a1922',
    borderColor: '#292735',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 12,
    padding: 12,
  },
  roomThumbnail: {
    alignItems: 'center',
    backgroundColor: '#6c4df6',
    borderRadius: 12,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  roomThumbnailText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  roomDetails: {
    flex: 1,
    marginLeft: 14,
  },
  roomTitle: {
    color: '#f7f4ff',
    fontSize: 15,
    fontWeight: '700',
  },
  roomMeta: {
    color: '#a6a2b8',
    fontSize: 12,
    marginTop: 5,
  },
  roomLiveDot: {
    backgroundColor: '#8ef0b1',
    borderRadius: 5,
    height: 10,
    marginRight: 4,
    width: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 24,
    paddingVertical: 6,
  },
  backButtonText: {
    color: '#b8aaff',
    fontSize: 15,
    fontWeight: '600',
  },
  detailHero: {
    alignItems: 'center',
    backgroundColor: '#6c4df6',
    borderRadius: 28,
    height: 180,
    justifyContent: 'center',
    marginBottom: 24,
  },
  detailTitle: {
    color: '#f7f4ff',
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.6,
    marginTop: 8,
  },
  detailMeta: {
    color: '#a6a2b8',
    fontSize: 14,
    marginTop: 10,
  },
  detailDivider: {
    backgroundColor: '#292735',
    height: 1,
    marginVertical: 24,
  },
  detailDescription: {
    color: '#c0bccd',
    fontSize: 16,
    lineHeight: 24,
  },
  joinButton: {
    alignItems: 'center',
    backgroundColor: '#6c4df6',
    borderRadius: 16,
    marginTop: 28,
    paddingVertical: 15,
  },
  joinedButton: {
    backgroundColor: '#2b8c59',
  },
  joinButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  messageCard: {
    backgroundColor: '#1a1922',
    borderColor: '#6c4df6',
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
  },
  tabBar: {
    backgroundColor: '#17161f',
    borderColor: '#292735',
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: 'row',
    margin: 16,
    padding: 6,
  },
  tab: {
    alignItems: 'center',
    borderRadius: 16,
    flex: 1,
    gap: 2,
    paddingVertical: 10,
  },
  activeTab: {
    backgroundColor: '#6c4df6',
  },
  tabIcon: {
    color: '#a6a2b8',
    fontSize: 18,
    lineHeight: 20,
  },
  tabLabel: {
    color: '#a6a2b8',
    fontSize: 12,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#ffffff',
  },
});
