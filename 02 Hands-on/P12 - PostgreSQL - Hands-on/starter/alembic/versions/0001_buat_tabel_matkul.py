"""Buat tabel matkul sebagai migrasi awal.

Revision ID: 0001
Revises:
"""
from alembic import op
import sqlalchemy as sa


revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    if not inspector.has_table("matkul"):
        op.create_table(
            "matkul",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column("kode", sa.String(length=12), nullable=False),
            sa.Column("nama", sa.Text(), nullable=False),
            sa.Column("sks", sa.Integer(), nullable=False),
            sa.UniqueConstraint("kode"),
            sa.CheckConstraint("sks BETWEEN 1 AND 6", name="ck_matkul_sks"),
        )


def downgrade() -> None:
    bind = op.get_bind()
    if sa.inspect(bind).has_table("matkul"):
        op.drop_table("matkul")
