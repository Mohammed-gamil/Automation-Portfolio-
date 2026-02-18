import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";

export default function DesignSystemPage() {
    return (
        <div className="min-h-screen bg-bg-base text-text-primary p-10 space-y-20">
            <Section>
                <Typography variant="h1" gradient className="mb-10">
                    Design System v2.0
                </Typography>

                <div className="grid gap-10">
                    {/* Typography Section */}
                    <div className="space-y-4">
                        <Typography variant="h2" accent>Typography</Typography>
                        <div className="p-6 border border-border-default rounded-2xl space-y-4">
                            <Typography variant="h1">Heading 1: The Quick Brown Fox</Typography>
                            <Typography variant="h2">Heading 2: The Quick Brown Fox</Typography>
                            <Typography variant="h3">Heading 3: The Quick Brown Fox</Typography>
                            <Typography variant="h4">Heading 4: The Quick Brown Fox</Typography>
                            <Typography variant="p">Paragraph: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Typography>
                            <Typography variant="lead">Lead: A larger paragraph styling for introductions.</Typography>
                            <Typography variant="small">Small: Fine print text.</Typography>
                            <Typography variant="mono">Mono: Code snippets and technical data.</Typography>
                        </div>
                    </div>

                    {/* Colors Section */}
                    <div className="space-y-4">
                        <Typography variant="h2" accent>Colors</Typography>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="h-24 rounded-lg bg-bg-base border border-border-default flex items-center justify-center">Base</div>
                            <div className="h-24 rounded-lg bg-bg-surface border border-border-default flex items-center justify-center">Surface</div>
                            <div className="h-24 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center">Elevated</div>
                            <div className="h-24 rounded-lg bg-accent text-black font-bold flex items-center justify-center">Accent</div>
                            <div className="h-24 rounded-lg bg-accent-dim text-white flex items-center justify-center">Accent Dim</div>
                        </div>
                    </div>

                    {/* Buttons Section */}
                    <div className="space-y-4">
                        <Typography variant="h2" accent>Buttons</Typography>
                        <div className="flex flex-wrap gap-4 p-6 border border-border-default rounded-2xl">
                            <Button variant="primary">Primary Button</Button>
                            <Button variant="secondary">Secondary Button</Button>
                            <Button variant="outline">Outline Button</Button>
                            <Button variant="ghost">Ghost Button</Button>
                            <Button variant="glow">Glow Button</Button>
                        </div>
                    </div>

                    {/* Cards Section */}
                    <div className="space-y-4">
                        <Typography variant="h2" accent>Cards</Typography>
                        <div className="grid md:grid-cols-3 gap-6">
                            <Card variant="default">
                                <Typography variant="h4">Default Card</Typography>
                                <Typography variant="p" className="mt-2">Standard background and border.</Typography>
                            </Card>
                            <Card variant="glass">
                                <Typography variant="h4">Glass Card</Typography>
                                <Typography variant="p" className="mt-2">Backdrop blur and translucency.</Typography>
                            </Card>
                            <Card variant="outline">
                                <Typography variant="h4">Outline Card</Typography>
                                <Typography variant="p" className="mt-2">Transparent with border only.</Typography>
                            </Card>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
