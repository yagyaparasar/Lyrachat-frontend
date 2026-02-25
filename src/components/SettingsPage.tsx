import { useState } from 'react';
import { ArrowLeft, User, Settings as SettingsIcon, Lock, Palette, Bell, HardDrive, HelpCircle, LogOut, Camera, Mail, Smartphone, Globe, Shield, Trash2, Database } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { ThemeToggle } from './ThemeToggle';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface SettingsPageProps {
  currentUserName: string;
  currentUserEmail?: string;
  onBack: () => void;
  onLogout: () => void;
}

type SettingsTab = 'profile' | 'general' | 'privacy' | 'personalization' | 'notification' | 'storage' | 'help';

export function SettingsPage({ currentUserName, currentUserEmail = 'user@example.com', onBack, onLogout }: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [name, setName] = useState(currentUserName);
  const [email, setEmail] = useState(currentUserEmail);
  const [phoneNumber, setPhoneNumber] = useState('');
  
  // General settings
  const [language, setLanguage] = useState('english');
  const [autoDownloadMedia, setAutoDownloadMedia] = useState(true);
  
  // Notification settings
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [desktopNotifications, setDesktopNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [groupNotifications, setGroupNotifications] = useState(true);

  // Privacy settings
  const [readReceipts, setReadReceipts] = useState(true);
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [profilePhotoVisibility, setProfilePhotoVisibility] = useState(true);
  const [lastSeenVisibility, setLastSeenVisibility] = useState(true);

  const tabs = [
    { id: 'profile' as SettingsTab, label: 'Profile', icon: User },
    { id: 'general' as SettingsTab, label: 'General', icon: SettingsIcon },
    { id: 'privacy' as SettingsTab, label: 'Privacy', icon: Lock },
    { id: 'personalization' as SettingsTab, label: 'Personalization', icon: Palette },
    { id: 'notification' as SettingsTab, label: 'Notification', icon: Bell },
    { id: 'storage' as SettingsTab, label: 'Storage', icon: HardDrive },
    { id: 'help' as SettingsTab, label: 'Help', icon: HelpCircle },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">Profile Settings</h2>
              <p className="text-muted-foreground">Manage your personal information</p>
            </div>

            <Separator />

            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24">
                  <AvatarFallback className="bg-gradient-to-br from-primary/30 to-secondary/30 text-2xl text-primary">
                    {currentUserName[0]?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <div>
                <h3 className="text-foreground mb-1">Profile Photo</h3>
                <p className="text-sm text-muted-foreground mb-3">Update your profile picture</p>
                <Button variant="outline" size="sm">Upload Photo</Button>
              </div>
            </div>

            <Separator />

            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="border-border"
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="pl-10 border-border"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number (Optional)</Label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="pl-10 border-border"
                />
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Save Changes
            </Button>
          </div>
        );

      case 'general':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">General Settings</h2>
              <p className="text-muted-foreground">Manage app preferences and behavior</p>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Language</Label>
                <p className="text-sm text-muted-foreground mb-3">Choose your preferred language</p>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-full max-w-xs border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="spanish">Spanish</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="german">German</SelectItem>
                    <SelectItem value="japanese">Japanese</SelectItem>
                    <SelectItem value="chinese">Chinese</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Auto-download Media</Label>
                  <p className="text-sm text-muted-foreground">Automatically download images and videos</p>
                </div>
                <Switch
                  checked={autoDownloadMedia}
                  onCheckedChange={setAutoDownloadMedia}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Archive Chats</Label>
                <p className="text-sm text-muted-foreground mb-3">Move old conversations to archive</p>
                <Button variant="outline">Manage Archives</Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Chat Backup</Label>
                <p className="text-sm text-muted-foreground mb-3">Automatically backup your conversations</p>
                <div className="flex gap-3">
                  <Button variant="outline">Backup Now</Button>
                  <Button variant="outline">Backup Settings</Button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notification':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">Notification Settings</h2>
              <p className="text-muted-foreground">Manage how you receive notifications</p>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Message Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive notifications for new messages</p>
                </div>
                <Switch
                  checked={messageNotifications}
                  onCheckedChange={setMessageNotifications}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Sound Effects</Label>
                  <p className="text-sm text-muted-foreground">Play sound when receiving messages</p>
                </div>
                <Switch
                  checked={soundEnabled}
                  onCheckedChange={setSoundEnabled}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Desktop Notifications</Label>
                  <p className="text-sm text-muted-foreground">Show notifications on your desktop</p>
                </div>
                <Switch
                  checked={desktopNotifications}
                  onCheckedChange={setDesktopNotifications}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive email updates and summaries</p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Group Notifications</Label>
                  <p className="text-sm text-muted-foreground">Get notified for group messages</p>
                </div>
                <Switch
                  checked={groupNotifications}
                  onCheckedChange={setGroupNotifications}
                />
              </div>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">Privacy Settings</h2>
              <p className="text-muted-foreground">Control your privacy and data</p>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Read Receipts</Label>
                  <p className="text-sm text-muted-foreground">Let others know when you've read their messages</p>
                </div>
                <Switch
                  checked={readReceipts}
                  onCheckedChange={setReadReceipts}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Online Status</Label>
                  <p className="text-sm text-muted-foreground">Show when you're active on LyraChat</p>
                </div>
                <Switch
                  checked={onlineStatus}
                  onCheckedChange={setOnlineStatus}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Profile Photo Visibility</Label>
                  <p className="text-sm text-muted-foreground">Allow everyone to see your profile photo</p>
                </div>
                <Switch
                  checked={profilePhotoVisibility}
                  onCheckedChange={setProfilePhotoVisibility}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Last Seen Visibility</Label>
                  <p className="text-sm text-muted-foreground">Show when you were last active</p>
                </div>
                <Switch
                  checked={lastSeenVisibility}
                  onCheckedChange={setLastSeenVisibility}
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <div>
                  <Label className="text-foreground">Blocked Contacts</Label>
                  <p className="text-sm text-muted-foreground mb-3">Manage blocked users</p>
                </div>
                <Button variant="outline">Manage Blocked Users</Button>
              </div>

              <Separator />

              <div className="space-y-4">
                <div>
                  <Label className="text-foreground">Security</Label>
                  <p className="text-sm text-muted-foreground mb-3">Two-factor authentication and security settings</p>
                </div>
                <Button variant="outline">Enable 2FA</Button>
              </div>
            </div>
          </div>
        );

      case 'personalization':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">Personalization Settings</h2>
              <p className="text-muted-foreground">Customize how LyraChat looks and feels</p>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Theme</Label>
                  <p className="text-sm text-muted-foreground">Switch between light and dark mode</p>
                </div>
                <ThemeToggle />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Color Accent</Label>
                <p className="text-sm text-muted-foreground mb-3">Choose your preferred accent color</p>
                <div className="flex gap-3">
                  <button className="w-12 h-12 rounded-full bg-[#B48EED] border-2 border-primary shadow-md ring-2 ring-primary/20" aria-label="Purple accent color" />
                  <button className="w-12 h-12 rounded-full bg-[#D6A2E8] border-2 border-transparent hover:border-secondary shadow-md" aria-label="Lavender accent color" />
                  <button className="w-12 h-12 rounded-full bg-[#9A7FD0] border-2 border-transparent hover:border-[#9A7FD0] shadow-md" aria-label="Deep purple accent color" />
                  <button className="w-12 h-12 rounded-full bg-[#C9A9FF] border-2 border-transparent hover:border-[#C9A9FF] shadow-md" aria-label="Light purple accent color" />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Chat Bubble Style</Label>
                <p className="text-sm text-muted-foreground mb-3">Choose your message bubble style</p>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-4 border-2 border-primary rounded-lg bg-accent/30 hover:bg-accent/50 transition-colors">
                    <div className="space-y-2">
                      <div className="bg-primary/80 rounded-2xl rounded-br-md px-3 py-2 text-xs text-primary-foreground">Rounded</div>
                      <div className="bg-secondary/60 rounded-2xl rounded-bl-md px-3 py-2 text-xs text-secondary-foreground ml-8">Default</div>
                    </div>
                  </button>
                  <button className="p-4 border-2 border-border rounded-lg bg-card hover:bg-accent/30 transition-colors">
                    <div className="space-y-2">
                      <div className="bg-primary/80 rounded-md px-3 py-2 text-xs text-primary-foreground">Square</div>
                      <div className="bg-secondary/60 rounded-md px-3 py-2 text-xs text-secondary-foreground ml-8">Modern</div>
                    </div>
                  </button>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Chat Wallpaper</Label>
                <p className="text-sm text-muted-foreground mb-3">Set a custom background for your chats</p>
                <Button variant="outline">Choose Wallpaper</Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Font Size</Label>
                <p className="text-sm text-muted-foreground mb-3">Adjust text size for better readability</p>
                <Select defaultValue="medium">
                  <SelectTrigger className="w-full max-w-xs border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                    <SelectItem value="extra-large">Extra Large</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 'storage':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">Storage Settings</h2>
              <p className="text-muted-foreground">Manage your data and storage usage</p>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Storage Usage</Label>
                <p className="text-sm text-muted-foreground mb-4">Current storage used by LyraChat</p>
                <div className="bg-accent/30 rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">Total Used</span>
                    <span className="font-medium text-foreground">1.2 GB / 5 GB</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div className="bg-primary h-2.5 rounded-full" style={{ width: '24%' }}></div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Storage Breakdown</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <Database className="w-4 h-4 text-primary" />
                      <span className="text-foreground">Messages</span>
                    </div>
                    <span className="text-muted-foreground">350 MB</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <Camera className="w-4 h-4 text-primary" />
                      <span className="text-foreground">Photos</span>
                    </div>
                    <span className="text-muted-foreground">680 MB</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <HardDrive className="w-4 h-4 text-primary" />
                      <span className="text-foreground">Files & Documents</span>
                    </div>
                    <span className="text-muted-foreground">170 MB</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Clear Cache</Label>
                <p className="text-sm text-muted-foreground mb-3">Free up space by clearing temporary files</p>
                <Button variant="outline">Clear Cache</Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label className="text-destructive">Clear All Data</Label>
                <p className="text-sm text-muted-foreground mb-3">Delete all messages, media, and files from this device</p>
                <Button variant="destructive" className="gap-2">
                  <Trash2 className="w-4 h-4" />
                  Clear All Data
                </Button>
              </div>
            </div>
          </div>
        );

      case 'help':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-2">Help & Support</h2>
              <p className="text-muted-foreground">Get help and learn more about LyraChat</p>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Help Center</Label>
                <p className="text-sm text-muted-foreground mb-3">Browse articles and guides</p>
                <Button variant="outline" className="gap-2">
                  <HelpCircle className="w-4 h-4" />
                  Visit Help Center
                </Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Contact Support</Label>
                <p className="text-sm text-muted-foreground mb-3">Get in touch with our support team</p>
                <Button variant="outline" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Email Support
                </Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Report a Problem</Label>
                <p className="text-sm text-muted-foreground mb-3">Let us know if something isn't working</p>
                <Button variant="outline">Report Issue</Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Privacy Policy</Label>
                <p className="text-sm text-muted-foreground mb-3">Learn how we protect your data</p>
                <Button variant="outline" className="gap-2">
                  <Shield className="w-4 h-4" />
                  View Privacy Policy
                </Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Terms of Service</Label>
                <p className="text-sm text-muted-foreground mb-3">Read our terms and conditions</p>
                <Button variant="outline">View Terms</Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>About LyraChat</Label>
                <div className="bg-accent/30 rounded-lg p-4 border border-border">
                  <p className="text-sm text-foreground mb-2">Version 1.0.0</p>
                  <p className="text-sm text-muted-foreground">
                    Beautiful conversations, simplified. Built with love for messaging.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-medium text-foreground">Settings</h1>
              <p className="text-sm text-muted-foreground">Manage your LyraChat preferences</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-[280px,1fr] gap-8">
            {/* Sidebar Navigation */}
            <aside className="space-y-2 lg:sticky lg:top-0 lg:self-start">
              <div className="bg-card border border-border rounded-lg p-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground shadow-md'
                          : 'text-foreground hover:bg-accent/50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <Separator className="my-4" />

              {/* Logout Button */}
              <Button
                variant="outline"
                onClick={onLogout}
                className="w-full justify-start text-destructive border-destructive/30 hover:bg-destructive/10 hover:border-destructive/50"
              >
                <LogOut className="w-5 h-5 mr-3" />
                Sign Out
              </Button>
            </aside>

            {/* Content Area */}
            <main className="bg-card border border-border rounded-lg p-8 mb-8">
              {renderContent()}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}