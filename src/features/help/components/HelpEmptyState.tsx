import GlassButton from "../../../shared/components/GlassButton";

interface HelpEmptyStateProps {
  message: string;
  actionLabel: string;
  onAction?: () => void;
}

function HelpEmptyState({ message, actionLabel, onAction }: HelpEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-body font-medium text-gray-80 text-center">{message}</p>
      <GlassButton label={actionLabel} onClick={onAction} className="w-50 h-12" />
    </div>
  );
}

export default HelpEmptyState;
