import { Image } from "antd";

// Fullscreen gallery (zoom, arrows, keyboard). Kept in its own module and
// loaded lazily from the project page, so antd is only downloaded when a
// visitor actually opens a screenshot.
export default function ImagePreview({
    images,
    open,
    current,
    onOpenChange,
    onChange,
}: {
    images: string[];
    open: boolean;
    current: number;
    onOpenChange: (open: boolean) => void;
    onChange: (index: number) => void;
}) {
    return (
        <div style={{ display: "none" }}>
            <Image.PreviewGroup
                items={images}
                preview={{
                    visible: open,
                    current,
                    onVisibleChange: onOpenChange,
                    onChange,
                }}
            />
        </div>
    );
}
