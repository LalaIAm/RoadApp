import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Mic,
  Search,
  MapPin,
  Calendar,
  Compass,
  Heart,
  User,
  Home,
  Settings,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../../../supabase/auth";

interface TripCardProps {
  destination: string;
  date: string;
  image: string;
  daysLeft: number;
}

const TripCard = ({
  destination,
  date,
  image,
  daysLeft = 0,
}: TripCardProps) => (
  <Card className="min-w-[280px] max-w-[280px] overflow-hidden rounded-xl border-none shadow-md">
    <div className="relative h-32 w-full overflow-hidden">
      <img
        src={image}
        alt={destination}
        className="h-full w-full object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <h3 className="text-lg font-semibold text-white">{destination}</h3>
        <p className="text-sm text-white/80">{date}</p>
      </div>
    </div>
    <CardContent className="p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Calendar className="h-4 w-4 text-blue-500" />
          <span className="text-xs text-gray-600">{daysLeft} days left</span>
        </div>
        <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </CardContent>
  </Card>
);

interface SuggestionCardProps {
  destination: string;
  description: string;
  image: string;
  match: number;
}

const SuggestionCard = ({
  destination,
  description,
  image,
  match = 85,
}: SuggestionCardProps) => (
  <Card className="min-w-[280px] max-w-[280px] overflow-hidden rounded-xl border-none shadow-md">
    <div className="relative h-32 w-full overflow-hidden">
      <img
        src={image}
        alt={destination}
        className="h-full w-full object-cover"
      />
      <div className="absolute top-2 right-2 rounded-full bg-blue-500 px-2 py-1 text-xs font-medium text-white">
        {match}% Match
      </div>
    </div>
    <CardContent className="p-3">
      <h3 className="text-base font-semibold">{destination}</h3>
      <p className="line-clamp-2 text-xs text-gray-600">{description}</p>
      <Button
        variant="ghost"
        size="sm"
        className="mt-2 h-8 w-full rounded-full bg-gray-100 text-xs hover:bg-gray-200"
      >
        Explore
      </Button>
    </CardContent>
  </Card>
);

interface ActivityItemProps {
  title: string;
  time: string;
  icon: React.ReactNode;
}

const ActivityItem = ({ title, time, icon }: ActivityItemProps) => (
  <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50">
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
      {icon}
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-medium">{title}</h4>
      <p className="text-xs text-gray-500">{time}</p>
    </div>
    <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
      <ChevronRight className="h-4 w-4" />
    </Button>
  </div>
);

const QuickAccessButton = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <div className="flex flex-col items-center gap-1">
    <Button
      variant="outline"
      size="icon"
      className="h-14 w-14 rounded-full border-none bg-blue-50 hover:bg-blue-100"
    >
      {icon}
    </Button>
    <span className="text-xs font-medium">{label}</span>
  </div>
);

export default function HomeDashboard() {
  const { user } = useAuth();
  const firstName = user?.user_metadata?.full_name?.split(" ")[0] || "Traveler";

  const upcomingTrips = [
    {
      destination: "San Francisco",
      date: "June 15-20, 2024",
      image:
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80",
      daysLeft: 12,
    },
    {
      destination: "New York City",
      date: "July 3-10, 2024",
      image:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
      daysLeft: 30,
    },
    {
      destination: "Miami",
      date: "August 5-12, 2024",
      image:
        "https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?w=800&q=80",
      daysLeft: 63,
    },
  ];

  const suggestions = [
    {
      destination: "Portland, Oregon",
      description:
        "Known for its parks, bridges and bicycle paths, as well as for its eco-friendliness and microbreweries.",
      image:
        "https://images.unsplash.com/photo-1572206912757-5a78ff4d79be?w=800&q=80",
      match: 95,
    },
    {
      destination: "Austin, Texas",
      description:
        "Live music capital of the world with a vibrant arts scene and outdoor activities.",
      image:
        "https://images.unsplash.com/photo-1530089711124-9ca31fb9e863?w=800&q=80",
      match: 88,
    },
    {
      destination: "Denver, Colorado",
      description:
        "Mile-high city with mountain views, outdoor recreation, and craft breweries.",
      image:
        "https://images.unsplash.com/photo-1546156929-a4c0ac411f47?w=800&q=80",
      match: 82,
    },
  ];

  const recentActivities = [
    {
      title: "Saved Golden Gate Park",
      time: "2 hours ago",
      icon: <Heart className="h-5 w-5 text-red-500" />,
    },
    {
      title: "Searched for hotels in NYC",
      time: "Yesterday",
      icon: <Search className="h-5 w-5 text-blue-500" />,
    },
    {
      title: "Updated Miami trip dates",
      time: "2 days ago",
      icon: <Calendar className="h-5 w-5 text-green-500" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-600">Road Dogs</h1>
          <Avatar className="h-9 w-9 cursor-pointer">
            <AvatarImage
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`}
              alt={user?.email || ""}
            />
            <AvatarFallback>{user?.email?.[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-16 px-4 pb-16">
        {/* Greeting */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Hi, {firstName}! 👋</h2>
          <p className="text-gray-500">Where are you heading today?</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative">
          <Input
            placeholder="Search destinations, hotels, activities..."
            className="pl-10 pr-10 py-6 rounded-full border-gray-200 bg-gray-50 text-sm"
          />
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
          >
            <Mic className="h-5 w-5 text-blue-500" />
          </Button>
        </div>

        {/* Quick Access Buttons */}
        <div className="mb-8">
          <div className="flex justify-between overflow-x-auto pb-2 gap-4">
            <QuickAccessButton
              icon={<MapPin className="h-6 w-6 text-blue-500" />}
              label="Nearby"
            />
            <QuickAccessButton
              icon={<Calendar className="h-6 w-6 text-purple-500" />}
              label="Trips"
            />
            <QuickAccessButton
              icon={<Compass className="h-6 w-6 text-green-500" />}
              label="Explore"
            />
            <QuickAccessButton
              icon={<Heart className="h-6 w-6 text-red-500" />}
              label="Saved"
            />
          </div>
        </div>

        {/* Map Preview */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Your Places</h3>
            <Button variant="link" className="text-blue-500 p-0 h-auto">
              View All
            </Button>
          </div>
          <Card className="overflow-hidden rounded-xl border-none shadow-sm">
            <div className="relative h-[150px] w-full bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69c07b?w=800&q=80"
                alt="Map preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button className="bg-white text-blue-600 hover:bg-blue-50">
                  Open Map
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Upcoming Trips */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Upcoming Trips</h3>
            <Button variant="link" className="text-blue-500 p-0 h-auto">
              View All
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {upcomingTrips.map((trip, index) => (
              <TripCard key={index} {...trip} />
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Recommended for You</h3>
            <Button variant="link" className="text-blue-500 p-0 h-auto">
              View All
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {suggestions.map((suggestion, index) => (
              <SuggestionCard key={index} {...suggestion} />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <Button variant="link" className="text-blue-500 p-0 h-auto">
              View All
            </Button>
          </div>
          <Card className="border-none shadow-sm rounded-xl overflow-hidden">
            <CardContent className="p-3">
              {recentActivities.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 px-4 py-2">
        <div className="flex items-center justify-around">
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 h-auto py-2"
          >
            <Home className="h-5 w-5 text-blue-600" />
            <span className="text-xs font-medium text-blue-600">Home</span>
          </Button>
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 h-auto py-2"
          >
            <Compass className="h-5 w-5 text-gray-400" />
            <span className="text-xs font-medium text-gray-400">Explore</span>
          </Button>
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 h-auto py-2"
          >
            <Calendar className="h-5 w-5 text-gray-400" />
            <span className="text-xs font-medium text-gray-400">Trips</span>
          </Button>
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 h-auto py-2"
          >
            <User className="h-5 w-5 text-gray-400" />
            <span className="text-xs font-medium text-gray-400">Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
