import type { LegalDoc, LineupProgram } from '../data/astralisData';
import { LegalModal, ProgramModal } from './DetailModal';

interface DetailModalPortalProps {
  program: LineupProgram | null;
  onCloseProgram: () => void;
  onReserveProgram: (program: LineupProgram, timeSlot: string) => void;
  legalDoc: LegalDoc | null;
  onCloseLegal: () => void;
}

export function DetailModalPortal({
  program,
  onCloseProgram,
  onReserveProgram,
  legalDoc,
  onCloseLegal,
}: DetailModalPortalProps) {
  return (
    <>
      <ProgramModal program={program} onClose={onCloseProgram} onReserve={onReserveProgram} />
      <LegalModal doc={legalDoc} onClose={onCloseLegal} />
    </>
  );
}
