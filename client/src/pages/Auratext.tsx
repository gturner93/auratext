import {
  AlignLeftIcon,
  BoldIcon,
  HeartIcon,
  ItalicIcon,
  RedoIcon,
  SearchIcon,
  SettingsIcon,
  UnderlineIcon,
  UndoIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const templateImages = [
  { src: "/figmaAssets/temp1.png", alt: "Template 1" },
  { src: "/figmaAssets/temp2.png", alt: "Template 2" },
  { src: "/figmaAssets/temp3.png", alt: "Template 3" },
  { src: "/figmaAssets/temp4.png", alt: "Template 4" },
  { src: "/figmaAssets/temp5.png", alt: "Template 5" },
  { src: "/figmaAssets/temp6.png", alt: "Template 6" },
];

const favoriteImages = [
  { src: "/figmaAssets/fav1.png", alt: "Favorite 1" },
  { src: "/figmaAssets/fav2.png", alt: "Favorite 2" },
  { src: "/figmaAssets/fav3.png", alt: "Favorite 3" },
  { src: "/figmaAssets/fav4.png", alt: "Favorite 4" },
  { src: "/figmaAssets/fav5.png", alt: "Favorite 5" },
  { src: "/figmaAssets/fav6.png", alt: "Favorite 6" },
];

const paletteColors = [
  { src: "/figmaAssets/palette1.png", alt: "Palette 1" },
  { src: "/figmaAssets/palette2.png", alt: "Palette 2" },
  { src: "/figmaAssets/palette3.png", alt: "Palette 3" },
  { src: "/figmaAssets/palette4.png", alt: "Palette 4" },
  { src: "/figmaAssets/palette5.png", alt: "Palette 5" },
];

const textColors = [
  { src: "/figmaAssets/color1.png", alt: "Color 1" },
  { src: "/figmaAssets/color2.png", alt: "Color 2" },
  { src: "/figmaAssets/color3.png", alt: "Color 3" },
  { src: "/figmaAssets/color4.png", alt: "Color 4" },
  { src: "/figmaAssets/color5.png", alt: "Color 5" },
  { src: "/figmaAssets/color6.png", alt: "Color 6" },
  { src: "/figmaAssets/color7.png", alt: "Color 7" },
  { src: "/figmaAssets/color8.png", alt: "Color 8" },
];

export const Auratext = (): JSX.Element => {
  return (
    <div className="bg-neutral-50 w-full min-w-[1654px] min-h-[1024px] flex flex-col">
      <header className="h-[82px] bg-white border-b flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-semibold">Auratext</h1>
          <div className="flex items-center gap-2">
            <div className="relative w-[393px]">
              <Input
                type="text"
                placeholder="Search"
                className="w-full h-[52px] pl-4 pr-12"
              />
              <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>
            <Button className="h-[52px] px-6">SearchIcon</Button>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="w-[68px] h-[68px]">
          <SettingsIcon className="w-6 h-6" />
        </Button>
      </header>

      <div className="flex flex-1 gap-4 p-4">
        <aside className="w-[333px] flex flex-col gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-2 mb-4">
                <Button variant="outline" className="flex-1 h-[67px]">
                  Quote Input
                </Button>
                <Button variant="outline" className="w-[140px] h-[67px]">
                  Library
                </Button>
              </div>
              <Textarea
                placeholder="Enter your quote here..."
                className="min-h-[123px] resize-none mb-4"
              />
              <Button className="w-full h-[59px] bg-orange-300 hover:bg-orange-400 text-black">
                Create Quote Art
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm font-medium mb-4">Favorites</h3>
              <div className="grid grid-cols-2 gap-4">
                {favoriteImages.map((fav, index) => (
                  <button
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={fav.src}
                      alt={fav.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>

        <main className="flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="w-[52px] h-[52px]">
              <UndoIcon className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" className="w-[52px] h-[52px]">
              <RedoIcon className="w-5 h-5" />
            </Button>
            <div className="flex-1" />
            <Button variant="outline" className="h-[52px] px-6 gap-2">
              <HeartIcon className="w-5 h-5" />
              Favorites
            </Button>
          </div>

          <Card className="flex-1">
            <CardContent className="p-8 h-full flex items-center justify-center">
              <div className="w-full max-w-[859px] h-[580px] bg-white rounded-lg border-2 border-gray-200 flex items-center justify-center">
                <p className="text-muted-foreground">Quote Generation Area</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-4">
            <Card className="flex-1">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Label className="text-sm">Text Font</Label>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="w-11 h-11">
                      <BoldIcon className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="w-11 h-11">
                      <ItalicIcon className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="w-11 h-11">
                      <UnderlineIcon className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="w-11 h-11">
                      <AlignLeftIcon className="w-5 h-5" />
                    </Button>
                  </div>
                  <Select defaultValue="normal">
                    <SelectTrigger className="w-[180px] h-11">
                      <SelectValue placeholder="Font Style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="italic">Italic</SelectItem>
                      <SelectItem value="oblique">Oblique</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="flex-1">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 flex-wrap">
                  {textColors.map((color, index) => (
                    <button
                      key={index}
                      className="w-[33px] h-[33px] rounded hover:scale-110 transition-transform"
                    >
                      <img
                        src={color.src}
                        alt={color.alt}
                        className="w-full h-full"
                      />
                    </button>
                  ))}
                  <Button variant="outline" size="sm" className="h-[33px]">
                    More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-4">
            <Button className="flex-1 h-[66px] bg-orange-300 hover:bg-orange-400 text-black">
              Re-Create Quote Art
            </Button>
            <Button className="flex-1 h-[66px]">Export</Button>
          </div>
        </main>

        <aside className="w-[312px] flex flex-col gap-4">
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm font-medium mb-4">Templates</h3>
              <div className="grid grid-cols-3 gap-2">
                {templateImages.map((template, index) => (
                  <button
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={template.src}
                      alt={template.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm font-medium mb-4">Fonts</h3>
              <Select>
                <SelectTrigger className="w-full h-[50px]">
                  <SelectValue placeholder="Choose Font" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="arial">Arial</SelectItem>
                  <SelectItem value="helvetica">Helvetica</SelectItem>
                  <SelectItem value="times">Times New Roman</SelectItem>
                </SelectContent>
              </Select>
              <div className="mt-4">
                <Label className="text-sm">Font Size</Label>
                <Input type="number" className="mt-2" defaultValue="16" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium">Colors</h3>
              </div>
              <div className="flex items-center justify-between mb-4">
                <Label className="text-sm">Auto Color Palette</Label>
                <Switch />
              </div>
              <div className="flex gap-2 mb-4">
                {paletteColors.map((palette, index) => (
                  <button
                    key={index}
                    className="w-[43px] h-[43px] rounded hover:scale-110 transition-transform"
                  >
                    <img
                      src={palette.src}
                      alt={palette.alt}
                      className="w-full h-full"
                    />
                  </button>
                ))}
              </div>
              <Button className="w-full h-16">Save Palette</Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
};
