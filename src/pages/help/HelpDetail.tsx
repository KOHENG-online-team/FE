import { Fragment, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import GlassButton from "../../shared/components/GlassButton";
import Alert from "../../shared/components/Alert";
import { useToast } from "../../shared/hooks/useToast";
import { useLoadMoreOnScroll } from "../../shared/hooks/useLoadMoreOnScroll";
import { ROUTES } from "../../shared/lib/routes";
import {
  HelpAnswerItem,
  HelpAnswerPrompt,
  HelpContentMenu,
  HelpRequestDetail,
  useDeleteHelpAnswer,
  useDeleteHelpRequest,
  useHelpAnswers,
  useHelpRequest,
  useReportHelpAnswer,
  useBlockHelpAuthor,
  useReportHelpRequest,
  type HelpAnswer,
} from "../../features/help";

// 신고 사유 입력 화면 디자인이 없어 서버 필수값인 reason을 기본 문구로 전송 (운영자가 보는 값이라 번역하지 않음)
const DEFAULT_REQUEST_REPORT_REASON =
  "사용자가 앱에서 도움 요청을 신고했습니다.";
const DEFAULT_ANSWER_REPORT_REASON = "사용자가 앱에서 답변을 신고했습니다.";

function HelpDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { data: helpRequest, isError } = useHelpRequest(id);
  const {
    data: answerPages,
    isPending: isAnswersPending,
    isError: isAnswersError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useHelpAnswers(id);
  const deleteRequest = useDeleteHelpRequest();
  const deleteAnswer = useDeleteHelpAnswer();
  const reportRequest = useReportHelpRequest();
  const reportAnswer = useReportHelpAnswer();
  const blockAuthor = useBlockHelpAuthor();
  const [showRequestMenu, setShowRequestMenu] = useState(false);
  const [confirmDeleteRequest, setConfirmDeleteRequest] = useState(false);
  const [menuAnswer, setMenuAnswer] = useState<HelpAnswer | null>(null);
  const [deletingAnswerId, setDeletingAnswerId] = useState<string | null>(null);
  // TODO: 채택 API가 생기면 서버 값과 요청으로 교체. 해결됨 처리와 같은지 기획 확인 필요
  const [acceptedAnswerId, setAcceptedAnswerId] = useState<string | null>(null);

  const answers = answerPages?.pages.flatMap((page) => page.items) ?? [];
  const loadMoreRef = useLoadMoreOnScroll<HTMLDivElement>({
    hasNextPage,
    isFetchingNextPage,
    isError: isAnswersError,
    fetchNextPage,
  });

  const goAnswerWrite = () => navigate(ROUTES.helpAnswerWrite(id));
  // 목록에서 들어왔으면 뒤로 가서 기록에 목록이 두 번 쌓이지 않게 함
  const leaveToList = () => {
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate(ROUTES.help, { replace: true });
  };

  const handleDeleteRequest = async () => {
    setConfirmDeleteRequest(false);
    try {
      await deleteRequest.mutateAsync(id);
      leaveToList();
    } catch {
      showToast(t("help.deleteFailed"));
    }
  };

  const handleDeleteAnswer = async (answerId: string) => {
    setDeletingAnswerId(null);
    try {
      await deleteAnswer.mutateAsync(answerId);
    } catch {
      showToast(t("help.deleteFailed"));
    }
  };

  const handleReport = async (report: () => Promise<unknown>) => {
    setShowRequestMenu(false);
    setMenuAnswer(null);
    try {
      await report();
      showToast(t("community.reported"));
    } catch {
      showToast(t("community.reportFailed"));
    }
  };

  const handleBlock = async (target: "request" | "answer", targetId: string) => {
    setShowRequestMenu(false);
    setMenuAnswer(null);
    try {
      await blockAuthor.mutateAsync({ target, id: targetId });
      showToast(t("community.blocked"));
      // 차단한 사람의 글은 더 볼 수 없으므로 목록으로 돌아감
      if (target === "request") leaveToList();
    } catch {
      showToast(t("community.blockFailed"));
    }
  };

  // TODO: 수정 API가 생기면 수정 화면으로 이동
  const handleEdit = () => {
    setShowRequestMenu(false);
    setMenuAnswer(null);
  };

  // 백그라운드 재조회 실패 시에는 받아 둔 데이터를 그대로 보여주고, 처음 조회에 실패했을 때만 목록으로
  if (!helpRequest) {
    return isError ? <Navigate to={ROUTES.help} replace /> : null;
  }

  const showEmpty = !isAnswersPending && answers.length === 0;
  const isClosed = helpRequest.state === "CLOSED";
  // 서버가 내 글에는 답변을 막고, 마감된 글은 디자인상 입력창이 사라져서 답변 입구를 숨김
  const canAnswer = !helpRequest.isMine && !isClosed;
  const emptyMessage = isAnswersError
    ? t("help.answersLoadFailed")
    : isClosed
      ? t("help.closedNoAnswers")
      : helpRequest.isMine
        ? t("help.noAnswersYet")
        : t("help.firstAnswer");
  const canAccept = helpRequest.isMine && !acceptedAnswerId && !isClosed;

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb onMore={() => setShowRequestMenu(true)} />

      <div
        className={`absolute inset-x-0 top-0 pt-29.75 flex ${canAnswer ? "bottom-26.5" : "bottom-0 pb-10"} flex-col overflow-y-auto overflow-x-clip scrollbar-hide`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        <HelpRequestDetail request={helpRequest} />
        <div className="h-2 mt-5 shrink-0 bg-gray-20" />

        {showEmpty ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-10">
            <p className="text-body font-medium leading-5 text-gray-80 text-center">
              {emptyMessage}
            </p>
            {!isAnswersError && canAnswer && (
              <GlassButton
                label={t("help.leaveAnswer")}
                className="h-10 px-5"
                onClick={goAnswerWrite}
              />
            )}
          </div>
        ) : (
          <>
            {answers.map((answer, i) => (
              <Fragment key={answer.id}>
                {/* 첫 답변 위는 본문 아래 구분선이 있고, 마지막 답변 아래는 선을 두지 않음 */}
                {i > 0 && <div className="h-2 shrink-0 bg-gray-20" />}
                <HelpAnswerItem
                  answer={answer}
                  onOpenMenu={setMenuAnswer}
                  isAccepted={answer.id === acceptedAnswerId}
                  onAccept={
                    canAccept ? () => setAcceptedAnswerId(answer.id) : undefined
                  }
                />
              </Fragment>
            ))}
            <div ref={loadMoreRef} className="h-px shrink-0" />
          </>
        )}
      </div>

      {canAnswer && <HelpAnswerPrompt onClick={goAnswerWrite} />}

      {showRequestMenu && (
        <HelpContentMenu
          isMine={helpRequest.isMine}
          onClose={() => setShowRequestMenu(false)}
          onDelete={() => {
            setShowRequestMenu(false);
            setConfirmDeleteRequest(true);
          }}
          onEdit={handleEdit}
          onReport={() =>
            handleReport(() =>
              reportRequest.mutateAsync({
                id,
                reason: DEFAULT_REQUEST_REPORT_REASON,
              }),
            )
          }
          onBlock={() => handleBlock("request", id)}
        />
      )}

      {menuAnswer && (
        <HelpContentMenu
          isMine={menuAnswer.isMine}
          onClose={() => setMenuAnswer(null)}
          onDelete={() => {
            setMenuAnswer(null);
            setDeletingAnswerId(menuAnswer.id);
          }}
          onEdit={handleEdit}
          onReport={() =>
            handleReport(() =>
              reportAnswer.mutateAsync({
                id: menuAnswer.id,
                reason: DEFAULT_ANSWER_REPORT_REASON,
              }),
            )
          }
          onBlock={() => handleBlock("answer", menuAnswer.id)}
        />
      )}

      {confirmDeleteRequest && (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setConfirmDeleteRequest(false)}
            className="absolute inset-0"
          />
          <Alert
            title={t("help.deleteRequestTitle")}
            description={t("community.deletePostDescription")}
            buttons={[
              {
                label: t("help.delete"),
                variant: "neutral",
                onClick: handleDeleteRequest,
              },
              {
                label: t("common.cancel"),
                variant: "primary",
                onClick: () => setConfirmDeleteRequest(false),
              },
            ]}
          />
        </>
      )}

      {deletingAnswerId && (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setDeletingAnswerId(null)}
            className="absolute inset-0"
          />
          <Alert
            title={t("help.deleteAnswerTitle")}
            description={t("community.deletePostDescription")}
            buttons={[
              {
                label: t("help.delete"),
                variant: "neutral",
                onClick: () => handleDeleteAnswer(deletingAnswerId),
              },
              {
                label: t("common.cancel"),
                variant: "primary",
                onClick: () => setDeletingAnswerId(null),
              },
            ]}
          />
        </>
      )}
    </div>
  );
}

export default HelpDetail;
