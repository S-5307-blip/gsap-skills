# Remotion pipeline

Use a data-driven composition. Keep the storyboard manifest as the source of truth and map each shot to a component.

```tsx
export const CinematicAd: React.FC<{ project: Project }> = ({ project }) => (
  <AbsoluteFill style={{ direction: "rtl", background: project.brand.background }}>
    {project.shots.map((shot) => (
      <Sequence key={shot.id} from={shot.start * project.fps} durationInFrames={shot.duration * project.fps}>
        <Shot shot={shot} />
      </Sequence>
    ))}
    <ArabicOverlay project={project} />
  </AbsoluteFill>
);
```

Load fonts before rendering. Keep generated images and 3D renders below the overlay layer so Arabic copy remains sharp and editable.

```bash
npx remotion render src/index.ts CinematicAd out/shamsaja-commercial-license.mp4
```

Render a review at a smaller resolution first, then render the approved final output.
